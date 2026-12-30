import {
    DeleteObjectCommand,
    GetObjectCommand,
    ListObjectsV2Command,
    NoSuchKey,
    PutObjectCommand,
    S3Client,
} from '@aws-sdk/client-s3'

export type StoredObject = { key: string; size: number }

/** One bucket. The tests use an in-memory version. */
export type ObjectStore = {
    list(): Promise<StoredObject[]>
    get(key: string): Promise<Buffer | null>
    put(key: string, body: Buffer, contentType: string, cacheControl: string): Promise<void>
    delete(key: string): Promise<void>
}

/** A local safety limit under the 10 GB free tier. It does not see other buckets of the account. */
export const STORAGE_LIMIT = 9 * 1000 ** 3

export function checkStorage(bytes: number) {
    if (bytes > STORAGE_LIMIT) {
        throw new Error(
            `A várható tárhely (${formatBytes(bytes)}) több lenne a ${formatBytes(STORAGE_LIMIT)} határnál. A galéria nem változott.`
        )
    }
}

export function formatBytes(bytes: number) {
    const size = Math.abs(bytes)
    if (size >= 1000 ** 3) return `${(bytes / 1000 ** 3).toFixed(2)} GB`
    if (size >= 1000 ** 2) return `${(bytes / 1000 ** 2).toFixed(1)} MB`
    return `${(bytes / 1000).toFixed(1)} kB`
}

type R2Options = { endpoint: string; accessKeyId: string; secretAccessKey: string }

export function createR2Store({ endpoint, accessKeyId, secretAccessKey }: R2Options, bucket: string): ObjectStore {
    const client = new S3Client({
        region: 'auto',
        endpoint,
        credentials: { accessKeyId, secretAccessKey },
        requestChecksumCalculation: 'WHEN_REQUIRED',
        responseChecksumValidation: 'WHEN_REQUIRED',
    })
    return {
        async list() {
            const objects: StoredObject[] = []
            let token: string | undefined
            do {
                const page = await client.send(new ListObjectsV2Command({ Bucket: bucket, ContinuationToken: token }))
                for (const { Key, Size } of page.Contents ?? []) if (Key) objects.push({ key: Key, size: Size ?? 0 })
                if (page.IsTruncated && !page.NextContinuationToken) throw new Error('Az R2 hiányos listát adott vissza.')
                token = page.IsTruncated ? page.NextContinuationToken : undefined
            } while (token)
            return objects
        },
        async get(key) {
            try {
                const response = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }))
                if (!response.Body) throw new Error(`Üres válasz: ${key}`)
                return Buffer.from(await response.Body.transformToByteArray())
            } catch (error) {
                if (error instanceof NoSuchKey) return null
                throw error
            }
        },
        async put(key, body, contentType, cacheControl) {
            await client.send(
                new PutObjectCommand({
                    Bucket: bucket,
                    Key: key,
                    Body: body,
                    ContentType: contentType,
                    CacheControl: cacheControl,
                })
            )
        },
        async delete(key) {
            await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }))
        },
    }
}

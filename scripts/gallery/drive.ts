import { auth, drive } from '@googleapis/drive'

export type DriveItem = {
    id: string
    name: string
    mimeType: string
    md5Checksum?: string | null
    modifiedTime?: string | null
    createdTime?: string | null
}

/** Read-only view of the Drive folder. The tests use an in-memory version. */
export type PhotoSource = {
    list(folderId: string): Promise<DriveItem[]>
    download(fileId: string): Promise<Buffer>
}

export const FOLDER_TYPE = 'application/vnd.google-apps.folder'
export const SHORTCUT_TYPE = 'application/vnd.google-apps.shortcut'

type PartialItem = { [Key in keyof DriveItem]?: DriveItem[Key] | null }
type Page = { files?: PartialItem[]; nextPageToken?: string | null; incompleteSearch?: boolean | null }

/** Collects every page; an incomplete answer is an error, so missing items are never taken for deleted ones. */
export async function listAllPages(getPage: (pageToken?: string) => Promise<Page>) {
    const items: DriveItem[] = []
    let pageToken: string | undefined
    do {
        const page = await getPage(pageToken)
        if (!page.files || page.incompleteSearch) throw new Error('A Drive hiányos listát adott vissza.')
        for (const { id, name, mimeType, md5Checksum, modifiedTime, createdTime } of page.files) {
            if (!id || !name || !mimeType) throw new Error('A Drive hiányos fájladatot adott vissza.')
            items.push({ id, name, mimeType, md5Checksum, modifiedTime, createdTime })
        }
        pageToken = page.nextPageToken ?? undefined
    } while (pageToken)
    return items
}

export function createDriveSource(): PhotoSource {
    const client = drive({
        version: 'v3',
        // The key file comes from GOOGLE_APPLICATION_CREDENTIALS.
        auth: new auth.GoogleAuth({ scopes: ['https://www.googleapis.com/auth/drive.readonly'] }),
    })
    return {
        list: (folderId) =>
            listAllPages(async (pageToken) => {
                const response = await client.files.list({
                    q: `'${folderId}' in parents and trashed = false`,
                    fields: 'nextPageToken, incompleteSearch, files(id, name, mimeType, md5Checksum, modifiedTime, createdTime)',
                    pageSize: 1000,
                    pageToken,
                    supportsAllDrives: true,
                    includeItemsFromAllDrives: true,
                })
                return response.data
            }),
        async download(fileId) {
            const response = await client.files.get(
                { fileId, alt: 'media', supportsAllDrives: true },
                { responseType: 'arraybuffer' }
            )
            return Buffer.from(response.data as unknown as ArrayBuffer)
        },
    }
}

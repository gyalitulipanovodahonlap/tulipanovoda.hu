import { parseFeed, PHOTO_PATH, type GalleryFeed } from '../../lib/gallery-feed.ts'
import { FOLDER_TYPE, SHORTCUT_TYPE, type DriveItem, type PhotoSource } from './drive.ts'
import { PROCESSING_VERSION, type ProcessedImage } from './images.ts'
import {
    buildFeed,
    byName,
    countLost,
    feedKeys,
    fileKind,
    fingerprint,
    folderDate,
    photoKeys,
    type Album,
    type GalleryState,
    type PhotoRecord,
} from './plan.ts'
import { checkStorage, formatBytes, type ObjectStore } from './storage.ts'

export const FEED_KEY = 'gallery.json'
export const STATE_KEY = 'gallery-state.json'

const FEED_CACHE = 'public, max-age=300'
// Short, so a withdrawn photo soon disappears from browsers too.
const PHOTO_CACHE = 'public, max-age=3600'
const PARALLEL = 4
/** After this many new photos the private state is saved, so an interrupted run can continue. */
const SAVE_EVERY = 50
/** Rough size of one finished photo with its thumbnail, for the check before the first upload. */
const EXPECTED_PHOTO_BYTES = 500_000

export type Dependencies = {
    source: PhotoSource
    publicStore: ObjectStore
    privateStore: ObjectStore
    processImage(original: Buffer, isHeic: boolean): Promise<ProcessedImage>
    canReadHeic: boolean
    log(line: string): void
    /** Asks for a typed confirmation; null when nobody can answer. */
    confirm: ((question: string) => Promise<boolean>) | null
}

export type Summary = {
    added: number
    changed: number
    unchanged: number
    skipped: number
    removed: number
    failed: number
    bytes: number
}

const toJson = (value: unknown) => Buffer.from(`${JSON.stringify(value, null, 2)}\n`)

function parseJson(body: Buffer, name: string): unknown {
    try {
        return JSON.parse(body.toString('utf8'))
    } catch {
        throw new Error(`A távoli ${name} fájl sérült. A galéria nem változott.`)
    }
}

async function readFeed(store: ObjectStore) {
    const body = await store.get(FEED_KEY)
    if (!body) return { body, feed: null }
    const feed = parseFeed(parseJson(body, FEED_KEY))
    if (!feed) throw new Error(`A távoli ${FEED_KEY} fájl hibás. A galéria nem változott.`)
    return { body, feed }
}

async function readState(store: ObjectStore): Promise<GalleryState> {
    const body = await store.get(STATE_KEY)
    if (!body) return { version: 1, folders: {}, photos: {} }
    const state = parseJson(body, STATE_KEY) as GalleryState | null
    if (state?.version !== 1 || !state.folders || !state.photos) throw new Error(`A távoli ${STATE_KEY} fájl hibás.`)
    return state
}

/** Stops at the first error, but waits for the work already started. */
async function forEachParallel<T>(items: T[], work: (item: T) => Promise<void>) {
    const queue = [...items]
    let failed = false
    const worker = async () => {
        while (queue.length > 0 && !failed) {
            try {
                await work(queue.shift() as T)
            } catch (error) {
                failed = true
                throw error
            }
        }
    }
    const results = await Promise.allSettled(Array.from({ length: PARALLEL }, worker))
    const rejected = results.find((result) => result.status === 'rejected')
    if (rejected) throw rejected.reason
}

export async function syncGallery(deps: Dependencies, { dryRun }: { dryRun: boolean }): Promise<Summary> {
    const { source, publicStore, privateStore, log, confirm } = deps
    const summary: Summary = { added: 0, changed: 0, unchanged: 0, skipped: 0, removed: 0, failed: 0, bytes: 0 }
    const { body: oldFeedBody, feed: oldFeed } = await readFeed(publicStore)
    const oldState = await readState(privateStore)

    // 1. List everything first: any error here stops the run before the first change.
    const albums: Album[] = []
    const rootItems = await source.list('')
    const folders = rootItems.filter((item) => item.mimeType === FOLDER_TYPE).sort(byName)
    if (folders.length === 0 && oldFeed && oldFeed.events.length > 0) {
        throw new Error('A Drive-mappa váratlanul üres. A galéria nem változott.')
    }
    for (const item of rootItems) {
        if (item.mimeType === FOLDER_TYPE || item.mimeType === SHORTCUT_TYPE) continue
        summary.skipped++
        log(`FIGYELEM: „${item.name}” nem eseménymappában van, kimarad.`)
    }
    for (const folder of folders) {
        const files: DriveItem[] = []
        for (const item of (await source.list(folder.id)).sort(byName)) {
            if (item.mimeType === SHORTCUT_TYPE) continue
            const kind = fileKind(item)
            if (oldState.photos[item.id] || kind === 'image' || (kind === 'heic' && deps.canReadHeic)) files.push(item)
            else {
                summary.skipped++
                log(`FIGYELEM: nem feldolgozható, kimarad: „${folder.name} / ${item.name}”.`)
            }
        }
        if (files.length === 0) log(`FIGYELEM: üres mappa, nem lesz belőle album: „${folder.name}”.`)
        albums.push({ folderId: folder.id, title: folder.name.normalize('NFC').trim(), date: folderDate(folder), files })
    }

    // 2. Find the new and changed photos.
    const publicObjects = new Map((await publicStore.list()).map(({ key, size }) => [key, size]))
    const privateBytes = (await privateStore.list()).reduce((sum, { size }) => sum + size, 0)
    let storedBytes = [...publicObjects.values()].reduce((sum, size) => sum + size, privateBytes)
    const isStored = (record: PhotoRecord) => Object.values(photoKeys(record.hash)).every((key) => publicObjects.has(key))
    const photos: Record<string, PhotoRecord> = {}
    const waiting: { album: Album; file: DriveItem; old?: PhotoRecord }[] = []
    for (const album of albums) {
        for (const file of album.files) {
            const old = oldState.photos[file.id]
            if (old) photos[file.id] = old
            if (old && old.fingerprint === fingerprint(file) && old.processing === PROCESSING_VERSION && isStored(old)) {
                summary.unchanged++
            } else waiting.push({ album, file, old })
        }
    }
    const removedFiles = Object.keys(oldState.photos).filter((id) => !photos[id])
    summary.removed = removedFiles.length

    if (dryRun) {
        for (const { album, file, old } of waiting) {
            if (old) summary.changed++
            else summary.added++
            log(`${old ? 'MÓDOSULT' : 'ÚJ'}: ${album.title} / ${file.name}`)
        }
        for (const album of albums) {
            const known = oldState.folders[album.folderId]
            if (known && known.title !== album.title) log(`ÁTNEVEZVE: „${known.title}” → „${album.title}”`)
        }
        const removedHashes = new Set(removedFiles.map((id) => oldState.photos[id].hash))
        for (const event of oldFeed?.events ?? []) {
            for (const photo of event.photos) {
                if (removedHashes.has(photo.image.split('/')[1])) log(`KIKERÜL: ${photo.alt} (${photo.image})`)
            }
        }
        // The new photos have no address yet, so their Drive id stands in for it.
        const planned = Object.fromEntries(
            waiting.map(({ file }) => [file.id, { fingerprint: '', processing: 0, hash: file.id, width: 1, height: 1 }])
        )
        log('\nA galéria eseményei ebben a sorrendben:')
        for (const event of buildFeed(albums, { ...photos, ...planned }).events) {
            log(`  ${event.title} (${event.photos.length} kép)`)
        }
        return summary
    }

    // 3. Make and upload the photos. Published files are never overwritten, their address comes from their content.
    checkStorage(storedBytes + waiting.length * EXPECTED_PHOTO_BYTES)
    const upload = async (key: string, body: Buffer) => {
        if (publicObjects.has(key)) return
        // Reserved before the upload, so the parallel ones count each other too.
        checkStorage(storedBytes + body.length)
        publicObjects.set(key, body.length)
        storedBytes += body.length
        summary.bytes += body.length
        await publicStore.put(key, body, 'image/webp', PHOTO_CACHE)
    }
    const replacedHashes = new Set<string>()
    const statePhotos = { ...oldState.photos }
    let finished = 0
    await forEachParallel(waiting, async ({ album, file, old }) => {
        const label = `${album.title} / ${file.name}`
        const original = await source.download(file.id)
        let image: ProcessedImage
        try {
            const kind = fileKind(file)
            if (kind === 'other') throw new Error('nem támogatott formátum')
            image = await deps.processImage(original, kind === 'heic')
        } catch (error) {
            summary.failed++
            log(`HIBA: ${label}: ${error instanceof Error ? error.message.split('\n')[0] : 'ismeretlen hiba'}`)
            if (old)
                log(`  FONTOS: a kép KORÁBBI változata maradt a honlapon. Ha azt le kell venni, törölje a fájlt a Drive-ból.`)
            return
        }
        const keys = photoKeys(image.hash)
        await upload(keys.image, image.full)
        await upload(keys.thumbnail, image.thumb)
        if (old && old.hash !== image.hash) replacedHashes.add(old.hash)
        const record: PhotoRecord = {
            fingerprint: fingerprint(file),
            processing: PROCESSING_VERSION,
            hash: image.hash,
            width: image.width,
            height: image.height,
        }
        photos[file.id] = record
        statePhotos[file.id] = record
        if (old) summary.changed++
        else summary.added++
        log(`${old ? 'MÓDOSULT' : 'ÚJ'}: ${label}`)
        if (++finished % SAVE_EVERY === 0) {
            await privateStore.put(STATE_KEY, toJson({ ...oldState, photos: statePhotos }), 'application/json', 'no-store')
        }
    })

    // 4. Replace the public list with a single write, then save the private state.
    const feed = buildFeed(albums, photos)
    const { lost, total } = countLost(oldFeed, feed, replacedHashes)
    if ((lost >= 10 && lost > total * 0.2) || (total > 0 && feed.events.length === 0)) {
        const question = `${lost} kép tűnne el a honlapról a(z) ${total} közül. Biztosan ezt szeretné?`
        if (!confirm || !(await confirm(question))) {
            throw new Error(`Szokatlanul sok kép tűnne el (${lost} / ${total}). A galéria nem változott.`)
        }
    }
    const feedBody = toJson(feed)
    if (!oldFeedBody?.equals(feedBody) && (oldFeedBody || feed.events.length > 0)) {
        await publicStore.put(FEED_KEY, feedBody, 'application/json; charset=utf-8', FEED_CACHE)
    }
    const sortById = <T>(record: Record<string, T>) =>
        Object.fromEntries(Object.entries(record).sort(([a], [b]) => (a < b ? -1 : 1)))
    const state: GalleryState = {
        version: 1,
        folders: sortById(Object.fromEntries(albums.map(({ folderId, title }) => [folderId, { title }]))),
        photos: sortById(photos),
    }
    if (!toJson(state).equals(toJson({ ...oldState, folders: sortById(oldState.folders), photos: sortById(oldState.photos) }))) {
        await privateStore.put(STATE_KEY, toJson(state), 'application/json', 'no-store')
    }

    // 5. Delete the files of the photos taken out just now.
    const used = feedKeys(feed)
    const unused = [...feedKeys(oldFeed)].filter((key) => !used.has(key) && publicObjects.has(key))
    const names = new Map(
        (oldFeed?.events ?? []).flatMap((event) =>
            event.photos.flatMap((photo) => [[photo.image, photo.alt] as const, [photo.thumbnail, photo.alt] as const])
        )
    )
    summary.bytes -= await deleteObjects(
        deps,
        unused.map((key) => ({ key, size: publicObjects.get(key) ?? 0, name: names.get(key) }))
    )
    return summary
}

/** Lists the files, then deletes them only after a confirmation. Returns the freed bytes. */
async function deleteObjects(
    { publicStore, log, confirm }: Dependencies,
    objects: { key: string; size: number; name?: string }[]
) {
    if (objects.length === 0) return 0
    log('A honlapon már nem használt, de közvetlen címen még elérhető fájlok:')
    for (const { key, size, name } of objects) log(`  ${key} (${formatBytes(size)})${name ? ` – ${name}` : ''}`)
    if (!confirm || !(await confirm(`Véglegesen törli ezt a(z) ${objects.length} fájlt?`))) {
        log('A fájlok megmaradtak. Később törölhetők: npm run gallery:sync -- --prune')
        return 0
    }
    let freed = 0
    for (const { key, size } of objects) {
        await publicStore.delete(key)
        freed += size
    }
    log(`${objects.length} fájl törölve.`)
    return freed
}

/** Removes every photo file that gallery.json does not use, for example after an interrupted run. */
export async function pruneGallery(deps: Dependencies, { dryRun }: { dryRun: boolean }) {
    const { feed } = await readFeed(deps.publicStore)
    if (!feed) throw new Error(`Nincs ${FEED_KEY}, ezért nem dönthető el, mely képek feleslegesek. Semmi sem törlődött.`)
    const used = feedKeys(feed satisfies GalleryFeed)
    const unused = (await deps.publicStore.list()).filter(({ key }) => PHOTO_PATH.test(key) && !used.has(key))
    if (unused.length === 0) deps.log('Nincs törölhető fájl.')
    if (dryRun) {
        for (const { key, size } of unused) deps.log(`TÖRÖLHETŐ: ${key} (${formatBytes(size)})`)
        return 0
    }
    return deleteObjects(deps, unused)
}

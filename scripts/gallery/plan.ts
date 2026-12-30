import { createHash } from 'node:crypto'
import type { FeedEvent, GalleryFeed } from '../../lib/gallery-feed.ts'
import type { DriveItem } from './drive.ts'

export type PhotoRecord = { fingerprint: string; processing: number; hash: string; width: number; height: number }

/** Private: links the Drive ids to the published files. */
export type GalleryState = {
    version: 1
    folders: Record<string, { title: string }>
    photos: Record<string, PhotoRecord>
}

/** The date only sets the order; the page does not show it separately. */
export type Album = { folderId: string; title: string; date: string; files: DriveItem[] }

const monthNames = [
    'január',
    'február',
    'március',
    'április',
    'május',
    'június',
    'július',
    'augusztus',
    'szeptember',
    'október',
    'november',
    'december',
]
const namedDate = new RegExp(`(?<!\\d)(20\\d{2})\\.?\\s*[-–]?\\s*(${monthNames.join('|')})(?:\\s+(\\d{1,2})(?!\\d))?`, 'iu')
const numericDate = /(?<!\d)(20\d{2})(?:\.\s*|[-/])(\d{1,2})(?!\d)(?:(?:\.\s*|[-/])(\d{1,2})(?!\d))?/
const yearOnly = /(?<!\d)20\d{2}(?!\d)/

/** The date in the folder name ("2026 június", "2026. 01. 22", "2026-06-05"), or the day the folder was made. Only for sorting. */
export function folderDate({ name, createdTime }: Pick<DriveItem, 'name' | 'createdTime'>) {
    const text = name.normalize('NFC')
    const named = namedDate.exec(text)
    const [, year, month, day] = named
        ? [named[0], named[1], monthNames.indexOf(named[2].toLocaleLowerCase('hu')) + 1, named[3]]
        : (numericDate.exec(text) ?? [])
    if (Number(month) >= 1 && Number(month) <= 12) {
        const date = `${year}-${String(month).padStart(2, '0')}`
        const isRealDay = Number(day) >= 1 && Number(day) <= new Date(Date.UTC(Number(year), Number(month), 0)).getUTCDate()
        return isRealDay ? `${date}-${String(day).padStart(2, '0')}` : date
    }
    return yearOnly.exec(text)?.[0] ?? createdTime?.slice(0, 10) ?? ''
}

export type FileKind = 'image' | 'heic' | 'other'

export function fileKind({ name, mimeType }: DriveItem): FileKind {
    if (['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) return 'image'
    return /^image\/hei[cf]/.test(mimeType) || /\.hei[cf]$/i.test(name) ? 'heic' : 'other'
}

export const fingerprint = (file: DriveItem) => file.md5Checksum ?? file.modifiedTime ?? ''

const collator = new Intl.Collator('hu', { numeric: true })
export const byName = (a: DriveItem, b: DriveItem) => collator.compare(a.name, b.name) || (a.id < b.id ? -1 : 1)

export const photoKeys = (hash: string) => ({ image: `gallery/${hash}/full.webp`, thumbnail: `gallery/${hash}/thumb.webp` })

/** A lasting id for the event that does not reveal the Drive id. */
const eventId = (folderId: string) => `evt_${createHash('sha256').update(folderId).digest('hex').slice(0, 12)}`

/** Files without a record (new and faulty) are left out, just like repeated pictures and albums without photos. */
export function buildFeed(albums: Album[], photos: Record<string, PhotoRecord>): GalleryFeed {
    const newestFirst = albums.toSorted(
        (a, b) => b.date.localeCompare(a.date) || collator.compare(a.title, b.title) || (a.folderId < b.folderId ? -1 : 1)
    )
    const events = newestFirst.map(({ folderId, title, files }): FeedEvent => {
        const records = new Map(files.flatMap(({ id }) => (photos[id] ? [[photos[id].hash, photos[id]] as const] : [])))
        return {
            id: eventId(folderId),
            title,
            photos: [...records.values()].map(({ hash, width, height }, i) => ({
                ...photoKeys(hash),
                alt: `${title} – ${i + 1}. kép`,
                width,
                height,
            })),
        }
    })
    return { version: 1, events: events.filter((event) => event.photos.length > 0) }
}

export const feedKeys = (feed: GalleryFeed | null) =>
    new Set((feed?.events ?? []).flatMap((event) => event.photos.flatMap((photo) => [photo.image, photo.thumbnail])))

/** Published pictures that would vanish without a newer version in their place. */
export function countLost(before: GalleryFeed | null, after: GalleryFeed, replacedHashes: Set<string>) {
    const kept = feedKeys(after)
    const old = new Set((before?.events ?? []).flatMap((event) => event.photos.map((photo) => photo.image)))
    const lost = [...old].filter((key) => !kept.has(key) && !replacedHashes.has(key.split('/')[1])).length
    return { lost, total: old.size }
}

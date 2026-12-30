// Shared by the gallery page and scripts/gallery, which Node runs directly: no "@/" imports here.

export type FeedPhoto = {
    /** Paths relative to the image host. */
    image: string
    thumbnail: string
    alt: string
    /** Pixel size of the large image. */
    width: number
    height: number
}

/** The title is the name of the Drive folder. The sync script puts the newest event first. */
export type FeedEvent = { id: string; title: string; photos: FeedPhoto[] }

export type GalleryFeed = { version: 1; events: FeedEvent[] }

/** Only files made by the sync script; this also keeps foreign addresses out of the page. */
export const PHOTO_PATH = /^gallery\/[a-z0-9]+\/(full|thumb)\.webp$/

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
const isSize = (value: unknown): value is number => Number.isInteger(value) && Number(value) > 0
const isPath = (value: unknown) => typeof value === 'string' && PHOTO_PATH.test(value)

const isPhoto = (value: unknown) =>
    isRecord(value) &&
    isPath(value.image) &&
    isPath(value.thumbnail) &&
    isText(value.alt) &&
    isSize(value.width) &&
    isSize(value.height)

const isEvent = (value: unknown) =>
    isRecord(value) && isText(value.id) && isText(value.title) && Array.isArray(value.photos) && value.photos.every(isPhoto)

/** The checked feed, or null when any part of it is wrong. */
export function parseFeed(value: unknown): GalleryFeed | null {
    if (!isRecord(value) || value.version !== 1 || !Array.isArray(value.events) || !value.events.every(isEvent)) return null
    const feed = value as GalleryFeed
    return new Set(feed.events.map((event) => event.id)).size === feed.events.length ? feed : null
}

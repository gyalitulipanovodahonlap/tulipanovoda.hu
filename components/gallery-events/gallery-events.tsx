'use client'
import { useEffect, useState } from 'react'
import EventPhotos from '@/components/event-photos/event-photos'
import { parseFeed, type FeedEvent } from '@/lib/gallery-feed'
import { GALLERY_URL } from '@/lib/gallery-url'

async function loadEvents(signal: AbortSignal): Promise<FeedEvent[]> {
    const response = await fetch(`${GALLERY_URL}/gallery.json`, { signal, credentials: 'omit' })
    // Before the first sync there is no list yet.
    if (response.status === 404) return []
    const feed = response.ok ? parseFeed(await response.json()) : null
    if (!feed) throw new Error('Wrong gallery.json')
    return feed.events.map((event) => ({
        ...event,
        photos: event.photos.map((photo) => ({
            ...photo,
            image: `${GALLERY_URL}/${photo.image}`,
            thumbnail: `${GALLERY_URL}/${photo.thumbnail}`,
        })),
    }))
}

/** The events come only from the published Drive folders, so the page changes without a new build. */
export default function GalleryEvents() {
    const [events, setEvents] = useState<FeedEvent[] | 'loading' | 'error'>(GALLERY_URL ? 'loading' : [])

    useEffect(() => {
        if (!GALLERY_URL) return
        const controller = new AbortController()
        loadEvents(controller.signal).then(setEvents, () => {
            if (!controller.signal.aborted) setEvents('error')
        })
        return () => controller.abort()
    }, [])

    if (typeof events === 'string' || events.length === 0) {
        return (
            <>
                <p role='status' className='text-lg'>
                    {events === 'loading'
                        ? 'A képek betöltése…'
                        : events === 'error'
                          ? 'A képeket most nem sikerült betölteni. Kérjük, próbálja meg később.'
                          : 'Hamarosan ide kerülnek az események képei.'}
                </p>
                {events === 'loading' && (
                    <noscript>
                        <p>A képek megtekintéséhez engedélyezze a JavaScriptet a böngészőben.</p>
                    </noscript>
                )}
            </>
        )
    }
    return (
        <div className='grid gap-10'>
            {events.map((event) => (
                <section key={event.id} className='min-w-0'>
                    <h2 className='text-[clamp(24px,3vw,34px)] leading-[1.2] text-balance text-brand'>{event.title}</h2>
                    {event.photos.length > 0 && <EventPhotos title={event.title} photos={event.photos} />}
                </section>
            ))}
        </div>
    )
}

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseFeed, type FeedEvent } from '../../lib/gallery-feed.ts'

const photo = { image: 'gallery/a84c/full.webp', thumbnail: 'gallery/a84c/thumb.webp', alt: 'Kép', width: 1600, height: 1067 }
const event = (id: string, title: string): FeedEvent => ({ id, title, photos: [photo] })
const feed = (...events: FeedEvent[]) => ({ version: 1 as const, events })

test('a hibás JSON-t elutasítja', () => {
    assert.ok(parseFeed(feed(event('a', 'Advent'))))
    const withPhoto = (change: object) => ({
        version: 1,
        events: [{ ...event('a', 'Advent'), photos: [{ ...photo, ...change }] }],
    })
    for (const wrong of [
        null,
        [],
        { version: 2, events: [] },
        feed(event('a', '')),
        feed(event('a', 'Advent'), event('a', 'Más')),
        withPhoto({ image: 'https://example.com/a.webp' }),
        withPhoto({ thumbnail: 'gallery/../x/thumb.webp' }),
        withPhoto({ width: 0 }),
        withPhoto({ alt: 1 }),
    ]) {
        assert.equal(parseFeed(wrong), null, JSON.stringify(wrong))
    }
})

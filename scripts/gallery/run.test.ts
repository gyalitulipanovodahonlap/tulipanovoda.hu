import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { parseFeed } from '../../lib/gallery-feed.ts'
import { FOLDER_TYPE, listAllPages, SHORTCUT_TYPE, type DriveItem } from './drive.ts'
import { folderDate } from './plan.ts'
import { FEED_KEY, pruneGallery, STATE_KEY, syncGallery, type Dependencies } from './run.ts'
import { STORAGE_LIMIT, type ObjectStore } from './storage.ts'

type File = { id: string; name: string; content: string; mimeType?: string }
type Folder = { id: string; name: string; files: File[] }

class MemoryStore implements ObjectStore {
    objects = new Map<string, Buffer>()
    writes: string[] = []
    /** Makes the write of matching keys fail. */
    failOn: RegExp | null = null
    extraBytes = 0
    async list() {
        const objects = [...this.objects].map(([key, body]) => ({ key, size: body.length }))
        return this.extraBytes ? [...objects, { key: 'mas', size: this.extraBytes }] : objects
    }
    async get(key: string) {
        return this.objects.get(key) ?? null
    }
    async put(key: string, body: Buffer) {
        if (this.failOn?.test(key)) throw new Error('megszakadt')
        this.writes.push(key)
        this.objects.set(key, body)
    }
    async delete(key: string) {
        this.writes.push(`törlés ${key}`)
        this.objects.delete(key)
    }
}

const files = (prefix: string, count: number): File[] =>
    Array.from({ length: count }, (_, i) => ({
        id: `${prefix}${i + 1}`,
        name: `${i + 1}.jpg`,
        content: `${prefix}-tartalom-${i + 1}`,
    }))

function setup(folders: Folder[]) {
    const publicStore = new MemoryStore()
    const privateStore = new MemoryStore()
    const world = {
        folders,
        rootExtras: [] as DriveItem[],
        downloads: [] as string[],
        lines: [] as string[],
        questions: [] as string[],
        answer: true as boolean | null,
        listError: false,
        publicStore,
        privateStore,
        feed: () => parseFeed(JSON.parse(publicStore.objects.get(FEED_KEY)?.toString() ?? 'null')),
        photoFiles: () => [...publicStore.objects.keys()].filter((key) => key.startsWith('gallery/')),
        writes: () => [...publicStore.writes, ...privateStore.writes],
        clear() {
            publicStore.writes = []
            privateStore.writes = []
            world.downloads = []
            world.lines = []
            world.questions = []
        },
        deps: (): Dependencies => ({
            source: {
                async list(folderId) {
                    if (!folderId) {
                        return [
                            ...world.folders.map(({ id, name }) => ({ id, name, mimeType: FOLDER_TYPE })),
                            ...world.rootExtras,
                        ]
                    }
                    if (world.listError) throw new Error('hiányos lista')
                    const folder = world.folders.find(({ id }) => id === folderId)
                    return (folder?.files ?? []).map(({ id, name, content, mimeType = 'image/jpeg' }) => ({
                        id,
                        name,
                        mimeType,
                        md5Checksum: createHash('md5').update(content).digest('hex'),
                    }))
                },
                async download(id) {
                    world.downloads.push(id)
                    return Buffer.from(world.folders.flatMap((folder) => folder.files).find((file) => file.id === id)!.content)
                },
            },
            publicStore,
            privateStore,
            async processImage(original) {
                if (original.includes('HIBÁS')) throw new Error('sérült kép')
                const hash = createHash('sha256').update(original).digest('hex').slice(0, 32)
                return { hash, full: original, thumb: Buffer.from('t'), width: 1600, height: 1067 }
            },
            canReadHeic: false,
            log: (line) => world.lines.push(line),
            confirm:
                world.answer === null
                    ? null
                    : async (question) => {
                          world.questions.push(question)
                          return world.answer as boolean
                      },
        }),
        sync: (dryRun = false) => syncGallery(world.deps(), { dryRun }),
        prune: (dryRun = false) => pruneGallery(world.deps(), { dryRun }),
    }
    return world
}

const advent = (count = 3): Folder => ({ id: 'mappa-advent', name: '2026-12 - Advent', files: files('a', count) })
const mikulas = (count = 2): Folder => ({
    id: 'mappa-mikulas',
    name: '2026-12-06 - Mikulás az óvodában',
    files: files('m', count),
})

test('a dátumot bárhol felismeri a mappa nevében', () => {
    for (const [name, date] of [
        ['Környezetvédelmi világnap: 2026 június', '2026-06'],
        ['Egészség hónap az oviban 2026. január', '2026-01'],
        ['Zöld nap 2026. Június 5.', '2026-06-05'],
        ['A magyar kultúra napja 2026. 01. 22', '2026-01-22'],
        ['2026-12-06 - Mikulás', '2026-12-06'],
        ['2026-12 - 24 ablak', '2026-12'],
        ['Tél 2026-02-30', '2026-02'],
        ['2025. Advent 3. gyertyagyújtás', '2025'],
        ['Tanév 2025-26', '2025'],
        ['Advent', '2026-12-30'],
    ]) {
        assert.equal(folderDate({ name: name.normalize('NFD'), createdTime: '2026-12-30T08:00:00.000Z' }), date, name)
    }
})

test('az esemény neve pontosan a mappa neve, a legfrissebb van elöl', async () => {
    const folder = (name: string, i: number): Folder => ({ id: `f${i}`, name, files: files(`f${i}-`, 1) })
    const names = ['Játék a hóban 2026. 01. 21', '2025. Advent', 'Környezetvédelmi világnap: 2026 június', 'Bozsik 2026. 01. 19']
    const world = setup(names.map(folder))
    await world.sync(true)
    const order = [names[2], names[0], names[3], names[1]]
    assert.deepEqual(
        world.lines.slice(-4),
        order.map((name) => `  ${name} (1 kép)`)
    )
    await world.sync()
    assert.deepEqual(
        world.feed()?.events.map(({ title }) => title),
        order
    )
    assert.equal(world.feed()?.events[0].photos[0].alt, 'Környezetvédelmi világnap: 2026 június – 1. kép')
})

test('minden lapot összegyűjt, a hiányos listát elutasítja', async () => {
    const item = (id: string) => ({ id, name: id, mimeType: 'image/jpeg' })
    const pages = new Map([
        [undefined, { files: [item('1')], nextPageToken: 'b' }],
        ['b', { files: [item('2')], nextPageToken: 'c' }],
        ['c', { files: [item('3')] }],
    ])
    const items = await listAllPages(async (token) => pages.get(token)!)
    assert.deepEqual(
        items.map(({ id }) => id),
        ['1', '2', '3']
    )
    await assert.rejects(listAllPages(async () => ({ files: [], incompleteSearch: true })))
    await assert.rejects(listAllPages(async () => ({})))
})

test('első futás: természetes sorrend, rejtett azonosítók; második futás: nulla írás és letöltés', async () => {
    const world = setup([advent(11), mikulas()])
    const summary = await world.sync()
    assert.equal(summary.added, 13)
    const feed = world.feed()
    assert.deepEqual(
        feed?.events.map(({ title }) => title),
        ['2026-12-06 - Mikulás az óvodában', '2026-12 - Advent']
    )
    const hash = (content: string) => createHash('sha256').update(content).digest('hex').slice(0, 32)
    assert.equal(feed?.events[1].photos[1].image, `gallery/${hash('a-tartalom-2')}/full.webp`)
    assert.equal(feed?.events[1].photos[10].alt, '2026-12 - Advent – 11. kép')
    assert.doesNotMatch(world.publicStore.objects.get(FEED_KEY)!.toString(), /mappa-|\.jpg/)
    assert.equal(world.publicStore.writes.at(-1), FEED_KEY)

    world.clear()
    world.folders.reverse()
    const second = await world.sync()
    assert.deepEqual([world.writes(), world.downloads, second.unchanged, second.bytes], [[], [], 13, 0])
})

test('a dry-run nem ír, nem tölt le és nem kérdez', async () => {
    const world = setup([advent(), mikulas()])
    assert.equal((await world.sync(true)).added, 5)
    assert.deepEqual([world.writes(), world.downloads], [[], []])
    await world.sync()
    world.clear()
    world.folders = [{ ...advent(2), name: '2026-12 - Adventi várakozás' }]
    const summary = await world.sync(true)
    assert.equal(summary.removed, 3)
    assert.deepEqual([world.writes(), world.downloads, world.questions], [[], [], []])
    assert.equal(world.lines.filter((line) => line.startsWith('KIKERÜL')).length, 3)
    assert.ok(world.lines.some((line) => line.startsWith('ÁTNEVEZVE')))
})

test('átnevezéskor csak az esemény neve változik', async () => {
    const world = setup([advent()])
    await world.sync()
    const id = world.feed()?.events[0].id
    world.clear()
    world.folders[0].name = '2026-12-01 - Adventi várakozás'
    await world.sync()
    const event = world.feed()?.events[0]
    assert.deepEqual([event?.id, event?.title], [id, '2026-12-01 - Adventi várakozás'])
    assert.deepEqual([world.downloads, world.writes()], [[], [FEED_KEY, STATE_KEY]])
})

test('a módosult képet kicseréli, a régi fájlt törli', async () => {
    const world = setup([advent()])
    await world.sync()
    const old = world.feed()!.events[0].photos[0].image
    world.clear()
    world.folders[0].files[0].content = 'új tartalom'
    const summary = await world.sync()
    assert.deepEqual([summary.changed, world.downloads], [1, ['a1']])
    assert.notEqual(world.feed()!.events[0].photos[0].image, old)
    assert.ok(!world.publicStore.objects.has(old))
})

test('a kivett képet megerősítés után törli', async () => {
    const world = setup([advent()])
    await world.sync()
    world.folders = [advent(2)]
    world.answer = false
    assert.equal((await world.sync()).removed, 1)
    assert.deepEqual([world.feed()?.events[0].photos.length, world.photoFiles().length], [2, 6])

    world.publicStore.objects.set('gallery/idegen.txt', Buffer.from('x'))
    world.clear()
    await world.prune(true)
    assert.deepEqual([world.writes(), world.lines.length], [[], 2])
    world.answer = true
    await world.prune()
    assert.equal(world.photoFiles().length, 5)
    assert.ok(world.publicStore.objects.has('gallery/idegen.txt'))
})

test('kérdezés nélküli futás nem töröl', async () => {
    const world = setup([advent()])
    await world.sync()
    world.folders = [advent(2)]
    world.answer = null
    await world.sync()
    assert.equal(world.photoFiles().length, 6)
})

test('a két albumban szereplő kép fájlja megmarad, amíg az egyik használja', async () => {
    const same = { id: 'x', name: 'x.jpg', content: 'a-tartalom-1' }
    const world = setup([advent(1), { id: 'b', name: '2026-11 - Másik', files: [same] }])
    await world.sync()
    world.folders = [advent(1)]
    await world.sync()
    assert.equal(world.photoFiles().length, 2)
})

test('egy eseményen belül az ismétlődő kép egyszer szerepel', async () => {
    const world = setup([advent()])
    world.folders[0].files.push({ id: 'masolat', name: '9.jpg', content: 'a-tartalom-1' })
    await world.sync()
    assert.equal(world.feed()?.events[0].photos.length, 3)
})

test('hibás kép: a többi felkerül, a korábbi változat megmarad', async () => {
    const world = setup([advent()])
    await world.sync()
    const old = world.feed()!.events[0].photos[0].image
    world.folders[0].files[0].content = 'HIBÁS'
    world.folders[0].files.push({ id: 'uj', name: '4.jpg', content: 'HIBÁS' }, { id: 'jo', name: '5.jpg', content: 'jó' })
    const summary = await world.sync()
    assert.deepEqual([summary.failed, summary.added], [2, 1])
    assert.equal(world.feed()!.events[0].photos[0].image, old)
    assert.equal(world.feed()!.events[0].photos.length, 4)
    assert.ok(world.lines.some((line) => line.includes('KORÁBBI változata')))
})

test('megszakadt feltöltés: a régi galéria marad, az újrafuttatás befejezi', async () => {
    const world = setup([advent()])
    await world.sync()
    const before = world.publicStore.objects.get(FEED_KEY)
    world.folders.push(mikulas(5))
    world.publicStore.failOn = /thumb/
    await assert.rejects(world.sync(), /megszakadt/)
    assert.equal(world.publicStore.objects.get(FEED_KEY), before)
    world.publicStore.failOn = null
    await world.sync()
    assert.equal(world.feed()?.events[0].photos.length, 5)
    assert.equal(world.photoFiles().length, 16)
})

test('megszakadt állapotmentés: az újrafuttatás ugyanazt az eredményt adja, árva fájl nélkül', async () => {
    const world = setup([advent()])
    world.privateStore.failOn = /./
    await assert.rejects(world.sync(), /megszakadt/)
    const published = world.publicStore.objects.get(FEED_KEY)!.toString()
    world.privateStore.failOn = null
    world.clear()
    await world.sync()
    assert.equal(world.publicStore.objects.get(FEED_KEY)!.toString(), published)
    assert.deepEqual(world.writes(), [STATE_KEY])
})

test('sok kép után menti a részeredményt', async () => {
    const world = setup([advent(60)])
    world.publicStore.failOn = new RegExp(FEED_KEY)
    await assert.rejects(world.sync())
    world.publicStore.failOn = null
    world.clear()
    await world.sync()
    assert.ok(world.downloads.length <= 10, `${world.downloads.length} letöltés`)
    assert.equal(world.feed()?.events[0].photos.length, 60)
})

test('listázási hiba és üres gyökér nem módosít semmit', async () => {
    const world = setup([advent()])
    await world.sync()
    world.clear()
    world.listError = true
    await assert.rejects(world.sync(), /hiányos/)
    world.listError = false
    world.folders = []
    await assert.rejects(world.sync(), /üres/)
    assert.deepEqual(world.writes(), [])
})

test('tömeges eltűnésnél megerősítést kér a JSON cseréje előtt', async () => {
    const world = setup([advent(20), mikulas()])
    await world.sync()
    world.folders = [advent(5), mikulas()]
    world.clear()
    for (const answer of [false, null]) {
        world.answer = answer
        await assert.rejects(world.sync(), /Szokatlanul sok/)
    }
    assert.deepEqual(world.writes(), [])
    world.answer = true
    await world.sync()
    assert.equal(world.questions.length, 3)
    assert.equal(world.photoFiles().length, 14)
})

test('sok módosult kép nem számít eltűnésnek', async () => {
    const world = setup([advent(20)])
    await world.sync()
    world.clear()
    for (const file of world.folders[0].files) file.content += ' új'
    await world.sync()
    assert.equal(world.questions.length, 1)
    assert.match(world.questions[0], /Véglegesen törli/)
})

test('a tárhelyhatár előtt leáll', async () => {
    const world = setup([advent()])
    world.publicStore.extraBytes = STORAGE_LIMIT - 1000
    await assert.rejects(world.sync(), /tárhely/)
    assert.deepEqual([world.writes(), world.downloads], [[], []])
})

test('más fájl, parancsikon és üres új mappa kimarad', async () => {
    const world = setup([{ id: 'ures', name: '2026-10 - Üres', files: [] }, advent(1)])
    world.rootExtras = [
        { id: 'l', name: 'jegyzet.txt', mimeType: 'text/plain' },
        { id: 'p', name: 'parancsikon', mimeType: SHORTCUT_TYPE },
    ]
    world.folders[1].files.push(
        { id: 'h', name: 'b.heic', content: 'h', mimeType: 'image/heif' },
        { id: 's', name: 'link', content: 's', mimeType: SHORTCUT_TYPE }
    )
    const summary = await world.sync()
    assert.deepEqual([summary.added, summary.skipped, summary.failed], [1, 2, 0])
    assert.equal(world.feed()?.events.length, 1)
})

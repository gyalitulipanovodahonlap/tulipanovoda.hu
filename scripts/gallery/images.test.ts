import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import sharpModule from 'sharp'
import type { default as Sharp } from '../../node_modules/sharp/dist/index.d.mts'
import { processImage } from './images.ts'

const sharp = sharpModule as unknown as typeof Sharp

/** Left half red, right half blue. */
const sample = (width: number, height: number) =>
    sharp({ create: { width, height, channels: 3, background: 'red' } }).composite([
        {
            input: { create: { width: Math.floor(width / 2), height, channels: 3, background: 'blue' } },
            left: Math.ceil(width / 2),
            top: 0,
        },
    ])

async function sizes(input: Buffer, isHeic = false) {
    const result = await processImage(input, isHeic)
    const [full, thumb] = await Promise.all([sharp(result.full).metadata(), sharp(result.thumb).metadata()])
    for (const { format, exif, icc, xmp, orientation } of [full, thumb]) {
        assert.equal(format, 'webp')
        assert.deepEqual([exif, icc, xmp, orientation], [undefined, undefined, undefined, undefined])
    }
    assert.deepEqual([full.width, full.height], [result.width, result.height])
    return { result, full: [full.width, full.height], thumb: [thumb.width, thumb.height] }
}

const rotatedWithGps = () =>
    sample(2000, 1000)
        .withExif({ IFD0: { Copyright: 'Titkos' }, IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '47/1 22/1 0/1' } })
        .withMetadata({ orientation: 6 })
        .jpeg()
        .toBuffer()

/** Orientation 6 turns the picture clockwise: the left (red) side gets to the top. */
async function assertUpright(webp: Buffer) {
    const { data, info } = await sharp(webp).removeAlpha().raw().toBuffer({ resolveWithObject: true })
    const at = (y: number) => [...data.subarray((y * info.width + 5) * info.channels, (y * info.width + 5) * info.channels + 3)]
    const [top, bottom] = [at(5), at(info.height - 5)]
    assert.ok(top[0] > 200 && top[2] < 60, `felül piros: ${top}`)
    assert.ok(bottom[2] > 200 && bottom[0] < 60, `alul kék: ${bottom}`)
}

test('a fekvő és az álló kép a határon belül marad, a kicsi nem nő', async () => {
    const landscape = await sizes(await sample(3000, 2000).jpeg().toBuffer())
    assert.deepEqual(
        [landscape.full, landscape.thumb],
        [
            [1600, 1067],
            [480, 320],
        ]
    )
    const portrait = await sizes(await sample(2000, 3000).png().toBuffer())
    assert.deepEqual(
        [portrait.full, portrait.thumb],
        [
            [1067, 1600],
            [320, 480],
        ]
    )
    const small = await sizes(await sample(300, 200).webp().toBuffer())
    assert.deepEqual(
        [small.full, small.thumb],
        [
            [300, 200],
            [300, 200],
        ]
    )
})

test('az elforgatott képet egyenesbe állítja és eltávolítja a GPS-adatot', async () => {
    const input = await rotatedWithGps()
    assert.ok((await sharp(input).metadata()).exif?.includes('Titkos'))
    const { result, full } = await sizes(input)
    assert.deepEqual(full, [800, 1600])
    assert.ok(!result.full.includes('Titkos'))
    await assertUpright(result.full)
})

test('a hibás és a csonka képet elutasítja', async () => {
    await assert.rejects(processImage(Buffer.from('nem kép'), false))
    const whole = await sharp({
        create: { width: 900, height: 900, channels: 3, background: 'red', noise: { type: 'gaussian', mean: 128, sigma: 40 } },
    })
        .jpeg()
        .toBuffer()
    await assert.rejects(processImage(whole.subarray(0, whole.length / 2), false))
})

test('azonos képből azonos cím lesz', async () => {
    const input = await sample(600, 400).jpeg().toBuffer()
    assert.equal((await processImage(input, false)).hash, (await processImage(input, false)).hash)
})

test('a HEIC-képet átalakítja', { skip: process.platform !== 'darwin' && 'csak macOS-en' }, async () => {
    const folder = mkdtempSync(join(tmpdir(), 'galeria-teszt-'))
    try {
        const [jpeg, heic] = [join(folder, 'a.jpg'), join(folder, 'a.heic')]
        writeFileSync(jpeg, await rotatedWithGps())
        execFileSync('/usr/bin/sips', ['-s', 'format', 'heic', jpeg, '--out', heic], { stdio: 'ignore' })
        const { result, full } = await sizes(readFileSync(heic), true)
        assert.deepEqual(full, [800, 1600])
        await assertUpright(result.full)
    } finally {
        rmSync(folder, { recursive: true, force: true })
    }
})

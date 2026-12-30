import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import sharpModule from 'sharp'
import type { default as Sharp } from '../../node_modules/sharp/dist/index.d.mts'

// vinext declares its own untyped 'sharp' module, so the real types are named here.
const sharp = sharpModule as unknown as typeof Sharp

/** Increase it when the sizes or qualities below change: every photo is then made again. */
export const PROCESSING_VERSION = 1

export type ProcessedImage = { hash: string; full: Buffer; thumb: Buffer; width: number; height: number }

const run = promisify(execFile)

/** Sharp cannot read HEIC; macOS can. */
async function heicToJpeg(input: Buffer) {
    const folder = await mkdtemp(join(tmpdir(), 'galeria-'))
    try {
        const [source, target] = [join(folder, 'kep.heic'), join(folder, 'kep.jpg')]
        await writeFile(source, input)
        await run('/usr/bin/sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '95', source, '--out', target])
        return await readFile(target)
    } finally {
        await rm(folder, { recursive: true, force: true })
    }
}

/** Turned upright, never enlarged. Sharp leaves out EXIF, GPS and all other metadata by default. */
const toWebp = (input: Buffer, size: number, quality: number) =>
    sharp(input, { failOn: 'error' })
        .autoOrient()
        .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
        .webp({ quality })
        .toBuffer({ resolveWithObject: true })

export async function processImage(original: Buffer, isHeic: boolean): Promise<ProcessedImage> {
    const input = isHeic ? await heicToJpeg(original) : original
    const full = await toWebp(input, 1600, 82)
    const thumb = await toWebp(input, 480, 75)
    // The address depends only on the finished picture, so it reveals nothing and a repeated upload finds the same place.
    const hash = createHash('sha256').update(`v${PROCESSING_VERSION}:`).update(full.data).digest('hex').slice(0, 32)
    return { hash, full: full.data, thumb: thumb.data, width: full.info.width, height: full.info.height }
}

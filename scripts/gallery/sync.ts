// Havi galériafrissítés: npm run gallery:sync (a beállítás a README „Galéria” részében).
import { existsSync, realpathSync } from 'node:fs'
import { relative, isAbsolute } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { parseArgs } from 'node:util'
import { createDriveSource } from './drive.ts'
import { processImage } from './images.ts'
import { pruneGallery, syncGallery, type Dependencies } from './run.ts'
import { createR2Store, formatBytes } from './storage.ts'

function readSettings() {
    const names = [
        'GOOGLE_APPLICATION_CREDENTIALS',
        'GOOGLE_DRIVE_FOLDER_ID',
        'R2_ENDPOINT',
        'R2_ACCESS_KEY_ID',
        'R2_SECRET_ACCESS_KEY',
        'R2_PUBLIC_BUCKET',
        'R2_PRIVATE_BUCKET',
    ] as const
    const missing = names.filter((name) => !process.env[name])
    if (missing.length > 0) throw new Error(`Hiányzó beállítás a .env.local fájlban: ${missing.join(', ')}`)
    const settings = Object.fromEntries(names.map((name) => [name, process.env[name]])) as Record<(typeof names)[number], string>

    if (!/^[\w-]+$/.test(settings.GOOGLE_DRIVE_FOLDER_ID)) throw new Error('A GOOGLE_DRIVE_FOLDER_ID nem mappaazonosító.')
    if (settings.R2_PUBLIC_BUCKET === settings.R2_PRIVATE_BUCKET) throw new Error('A két R2 bucket nem lehet ugyanaz.')
    if (!existsSync(settings.GOOGLE_APPLICATION_CREDENTIALS)) throw new Error('A Google-kulcsfájl nem található.')
    const inProject = relative(realpathSync(process.cwd()), realpathSync(settings.GOOGLE_APPLICATION_CREDENTIALS))
    if (!inProject.startsWith('..') && !isAbsolute(inProject)) throw new Error('A Google-kulcsfájl a projekten kívül legyen.')
    return settings
}

async function confirm(question: string) {
    const prompt = createInterface({ input: process.stdin, output: process.stdout })
    try {
        return (await prompt.question(`${question} Írja be: igen  > `)).trim().toLowerCase() === 'igen'
    } finally {
        prompt.close()
    }
}

async function main() {
    const { values } = parseArgs({ options: { 'dry-run': { type: 'boolean' }, prune: { type: 'boolean' } } })
    const dryRun = values['dry-run'] ?? false
    const settings = readSettings()
    const r2 = {
        endpoint: settings.R2_ENDPOINT,
        accessKeyId: settings.R2_ACCESS_KEY_ID,
        secretAccessKey: settings.R2_SECRET_ACCESS_KEY,
    }
    const drive = createDriveSource()
    const deps: Dependencies = {
        // The empty id stands for the publishable root folder.
        source: { ...drive, list: (folderId) => drive.list(folderId || settings.GOOGLE_DRIVE_FOLDER_ID) },
        publicStore: createR2Store(r2, settings.R2_PUBLIC_BUCKET),
        privateStore: createR2Store(r2, settings.R2_PRIVATE_BUCKET),
        processImage,
        canReadHeic: process.platform === 'darwin',
        log: (line) => console.log(line),
        confirm: process.stdin.isTTY && process.stdout.isTTY ? confirm : null,
    }

    if (dryRun) console.log('Próba: semmi sem változik.\n')
    if (values.prune) {
        const freed = await pruneGallery(deps, { dryRun })
        console.log(`\nFelszabadult tárhely: ${formatBytes(freed)}`)
        return
    }
    const summary = await syncGallery(deps, { dryRun })
    console.log(`
${dryRun ? 'Tervezett változások' : 'Kész'}
  Új:           ${summary.added}
  Módosult:     ${summary.changed}
  Változatlan:  ${summary.unchanged}
  Kihagyott:    ${summary.skipped}
  Eltávolított: ${summary.removed}
  Hibás:        ${summary.failed}
  Tárhely:      ${dryRun ? 'a próba nem számolja' : `${summary.bytes > 0 ? '+' : ''}${formatBytes(summary.bytes)}`}`)
    if (summary.failed > 0) process.exitCode = 1
}

main().catch((error: unknown) => {
    // Only the message: the full error objects of the clients can contain request headers.
    console.error(`\nHIBA: ${error instanceof Error ? error.message : 'ismeretlen hiba'}`)
    process.exitCode = 1
})

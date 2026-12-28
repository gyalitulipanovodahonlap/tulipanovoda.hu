// Documents live in public/dokumentumok/<page>, in the folder of the page that lists them.
// Their old WordPress addresses are redirected in next.config.ts.
// `missing: true`: a fájl még nincs a public/ mappában, ezért a címe link nélkül látszik.
// Ha a fájl a helyére került, csak ezt a jelölést kell törölni a sorából.
export type SiteDocument = { href: string; title: string; note: string; missing?: true }

export const documents = {
    etkezesiDij: {
        href: '/dokumentumok/ebed/2026.januar-1-tol-ervenyes-etkezesi-dijak.pdf',
        title: 'Étkezési díj',
        note: '2026. január 1-től érvényes',
    },
    ingyenes: {
        href: '/dokumentumok/ebed/NYILATKOZAT2025_ingyenes_ovodai_etkezeshez-osszeg-nelkuli.docx',
        title: 'Nyilatkozat ingyenes étkezéshez',
        note: 'Kitöltendő nyomtatvány',
    },
    atutalasos: {
        href: '/dokumentumok/ebed/NYILATKOZAT2025-atutalasos-etkezes-befizeteshez.docx',
        title: 'Nyilatkozat átutalásos étkezőknek',
        note: 'Kitöltendő nyomtatvány',
    },
    specialis: {
        href: '/dokumentumok/ebed/spec-etk.pdf',
        title: 'Speciális étrend tájékoztató',
        note: 'Tudnivalók szülőknek',
    },
    ingyenesTajekoztato: {
        href: '/dokumentumok/ebed/tajekoztato.pdf',
        title: 'Tájékoztató az ingyenes bölcsődei és óvodai gyermekétkeztetésről',
        note: 'Tudnivalók szülőknek',
    },
    korzethatar: {
        href: '/dokumentumok/fooldal/korzethatar.pdf',
        title: 'Körzethatárok',
        note: 'Melyik utca tartozik hozzánk',
    },
} satisfies Record<string, SiteDocument>

// Az Alap dokumentumaink oldal listája, a megjelenés sorrendjében.
export const coreDocuments: SiteDocument[] = [
    { href: '/dokumentumok/alap-dokumentumaink/Munkaterv-2025-26_s.pdf', title: 'Munkaterv', note: '2025/2026' },
    { href: '/dokumentumok/alap-dokumentumaink/Ped.pr_.-2025.09.01_s.pdf', title: 'Pedagógiai program', note: '2025.09.01.' },
    {
        href: '/dokumentumok/alap-dokumentumaink/SZMSZ-2025.09.01-1_s.pdf',
        title: 'Szervezeti és Működési Szabályzat',
        note: '2025.09.01.',
    },
    { href: '/dokumentumok/alap-dokumentumaink/Hazirend-2025.09.01_s.pdf', title: 'Házirend', note: '2025.09.01.' },
    {
        href: '/dokumentumok/alap-dokumentumaink/Kozzeteteli-lista-2025.10.01.pdf',
        title: 'Közzétételi lista',
        note: '2025.10.01.',
    },
    {
        href: '/dokumentumok/alap-dokumentumaink/Gyakornoki-szabalyzat-2025.-09.-01.pdf',
        title: 'Gyakornoki szabályzat',
        note: '2025.09.01.',
    },
    {
        href: '/dokumentumok/alap-dokumentumaink/kirandulasok_eljarasi_rendje-2023.pdf',
        title: 'Kirándulás eljárásrend',
        note: '2024.09.01.',
    },
]

// A Munkaközösségeink oldal listája.
export const workGroupDocuments: SiteDocument[] = [
    {
        href: '/dokumentumok/munkakozossegeink/Fejlesztest-elosegito-Munkakozosseg.pdf',
        title: 'Fejlesztést elősegítő Munkaközösség',
        note: 'A munkaközösség bemutatása',
    },
]

// Az Ebéd oldal tetején látszik. Díjváltozáskor a fenti etkezesiDij bejegyzéssel együtt kell átírni.
export const mealFeeNote =
    'Az óvodai étkezés (tízórai, ebéd, uzsonna) díja 2026. január 1-től bruttó 880 Ft naponta, Gyál Város Önkormányzata 14/2025. (XI. 4.) rendelete szerint.'

/** Files are served from public/dokumentumok; everything else is a page of the site. */
export function isFile(href: string) {
    return href.startsWith('/dokumentumok/')
}

/** "PDF", "DOCX"… for a file, "Oldal" for a page of the site. */
export function linkType(href: string) {
    return isFile(href) ? href.split('.').pop()!.toUpperCase() : 'Oldal'
}

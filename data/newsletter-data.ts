// `pdf`: a fájl neve a public/dokumentumok/havi-hireink/ mappában. Ha nincs megadva, a lapszám a listában látszik, de nem választható.
// `missing: true`: a PDF neve ismert, de a fájl még nincs a helyén. Ha odakerült, csak ezt a jelölést kell törölni a sorából.
// Közzététel előtt: a lapszámokban gyerekek fényképei és munkatársak nevei vannak, ehhez hozzájárulás kell.
type Issue = { month: string; group: string; pdf?: string; missing?: true }

// A legfrissebb lapszám van elöl; az új a lista elejére kerül.
const issues: Issue[] = [
    { month: '2026. június', group: 'Méhecske', pdf: 'Tulipan-Hirek_Junius_Mehecske-csoport.pdf' },
    { month: '2026. május', group: 'Napocska', pdf: 'Tulipan-Hirek-Napocska-csoport-Majus.pdf' },
    { month: '2026. április', group: 'Pillangó', pdf: 'Tulipan-Hirek_Pillango-csoport_Aprilis.pdf' },
    { month: '2026. március', group: 'Napraforgó', pdf: 'Tulipan-Hirek_Napraforgo-csoport_marcius.pdf' },
    { month: '2026. február', group: 'Katica', pdf: 'Tulipan-Hirek_Katica-csoport_Februar_pdf.pdf' },
    { month: '2026. január', group: 'Halacska', pdf: 'Tulipan-Hirek-Halacska-csoport-Januar.pdf' },
    { month: '2025. december', group: 'Őzike', pdf: 'Tulipan-Hirek-Ozike-csoport-December.pdf' },
    { month: '2025. november', group: 'Maci', pdf: 'Tulipan-Hirek-Maci-csoport-November2.pdf' },
    { month: '2025. október', group: 'Virág', pdf: 'Tulipan-hirek-Virag-csoport-Oktober.pdf' },
    { month: '2025. szeptember', group: 'Delfin', pdf: 'Tulipan-hirek-Delfin-csoport-Szeptember.pdf' },
]

export type Newsletter = { month: string; group: string; href?: string }

export const newsletters: Newsletter[] = issues.map(({ month, group, pdf, missing }) => ({
    month,
    group,
    href: pdf && !missing ? `/dokumentumok/havi-hireink/${pdf}` : undefined,
}))

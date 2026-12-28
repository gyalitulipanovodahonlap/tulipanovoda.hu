import type { NextConfig } from 'next'

// Files that had a /wp-content/uploads/ address on the old site, by their folder in public/dokumentumok.
// Saved links and search results still use the old addresses. New files do not need an entry.
const oldUploads = {
    'alap-dokumentumaink': [
        '2023/11/kirandulasok_eljarasi_rendje-2023.pdf',
        '2025/11/Gyakornoki-szabalyzat-2025.-09.-01.pdf',
        '2025/11/Hazirend-2025.09.01_s.pdf',
        '2025/11/Kozzeteteli-lista-2025.10.01.pdf',
        '2025/11/Munkaterv-2025-26_s.pdf',
        '2025/11/Ped.pr_.-2025.09.01_s.pdf',
        '2025/11/SZMSZ-2025.09.01-1_s.pdf',
    ],
    ebed: [
        '2024/09/spec-etk.pdf',
        '2024/09/tajekoztato.pdf',
        '2025/11/NYILATKOZAT2025-atutalasos-etkezes-befizeteshez.docx',
        '2025/11/NYILATKOZAT2025_ingyenes_ovodai_etkezeshez-osszeg-nelkuli.docx',
        '2026/01/2026.januar-1-tol-ervenyes-etkezesi-dijak.pdf',
    ],
    fooldal: ['2024/10/korzethatar.pdf'],
    'havi-hireink': [
        '2025/11/Tulipan-hirek-Delfin-csoport-Szeptember.pdf',
        '2025/11/Tulipan-hirek-Virag-csoport-Oktober.pdf',
        '2025/12/Tulipan-Hirek-Maci-csoport-November2.pdf',
        '2026/01/Tulipan-Hirek-Ozike-csoport-December.pdf',
        '2026/09/Tulipan-Hirek-Napocska-csoport-Majus.pdf',
        '2026/09/Tulipan-Hirek_Junius_Mehecske-csoport.pdf',
        '2026/09/Tulipan-Hirek_Katica-csoport_Februar_pdf.pdf',
        '2026/09/Tulipan-Hirek_Napraforgo-csoport_marcius.pdf',
        '2026/09/Tulipan-Hirek_Pillango-csoport_Aprilis.pdf',
    ],
    munkakozossegeink: ['2023/12/Fejlesztest-elosegito-Munkakozosseg.pdf'],
}

// The old WordPress site used trailing slashes; keep every page address unchanged.
const nextConfig: NextConfig = {
    trailingSlash: true,
    async redirects() {
        return Object.entries(oldUploads).flatMap(([page, files]) =>
            files.map((file) => ({
                source: `/wp-content/uploads/${file}`,
                destination: `/dokumentumok/${page}/${file.split('/').pop()}`,
                permanent: true,
            }))
        )
    },
}

export default nextConfig

import { documents } from './documents-data'

export type MenuLink = { href: string; label: string }
export type MenuItem = MenuLink & { children?: MenuLink[] }

// Same names and order as the menu of the original site.
export const menu: MenuItem[] = [
    {
        href: '/',
        label: 'Rólunk',
        children: [
            { href: '/alap-dokumentumaink/', label: 'Alap dokumentumaink' },
            { href: documents.korzethatar.href, label: 'Körzethatárok' },
            { href: '/megszerzett-cimeink/', label: 'Megszerzett címeink' },
            { href: '/munkakozossegeink/', label: 'Munkaközösségeink' },
            { href: '/zold-ovoda/', label: 'Zöld óvoda' },
            { href: '/irasaink-rolunk-irtak/', label: 'Írásaink, rólunk írták' },
            { href: '/buszkesegeink/', label: 'Büszkeségeink' },
            { href: '/tamogatoink/', label: 'Támogatóink' },
            { href: '/allasajanlataink/', label: 'Állásajánlataink' },
            { href: '/gyermekvedelem/', label: 'Gyermekvédelem' },
        ],
    },
    { href: '/bemutatkozunk/', label: 'Bemutatkozunk' },
    { href: '/galeria/', label: 'Eseményeink képekben' },
    { href: '/szolgaltatasaink/', label: 'Szolgáltatásaink' },
    {
        href: '/ebed/',
        label: 'Ebéd',
        children: [
            { href: documents.etkezesiDij.href, label: 'Étkezési díj' },
            { href: documents.atutalasos.href, label: 'Nyilatkozat átutalásos étkezőknek' },
            { href: documents.ingyenes.href, label: 'Nyilatkozat ingyenes étkezéshez' },
            { href: documents.specialis.href, label: 'Speciális étrend tájékoztató' },
            {
                href: documents.ingyenesTajekoztato.href,
                label: 'Tájékoztató az ingyenes bölcsődei és óvodai gyermekétkeztetésről',
            },
        ],
    },
    { href: '/egeszsegsarok/', label: 'Egészségsarok' },
    { href: '/iskolaerettseg/', label: 'Iskolaérettség' },
    { href: '/havi-hireink/', label: 'Tulipán Hírmondó' },
]

import { documents } from './documents-data'
import { foundation } from './home-data'

export type NewsItem = {
    /** Shown above the title, for example "2026. november 17." */
    date: string
    title: string
    text: string
    link?: { href: string; label: string }
}

// A Friss hírek panel tartalma. Új hír: másoljon ide egy bejegyzést a lista ELEJÉRE,
// írja át a szövegét, majd telepítse újra az oldalt (npm run deploy).
export const news: NewsItem[] = [
    {
        date: '2026. január 1.',
        title: 'Új étkezési díjak',
        text: '2026. január 1-től új étkezési díjak érvényesek.',
        link: { href: documents.etkezesiDij.href, label: 'Étkezési díj (PDF)' },
    },
    {
        date: '2025. március',
        title: 'Adó 1% felajánlása',
        text: `Szívesen fogadjuk adójuk 1%-ának felajánlását az ${foundation.name} javára. Adószám: ${foundation.taxNumber}`,
    },
    {
        date: 'Közlemény',
        title: 'Megváltoztak az intézmény e-mail címei',
        text: 'Az új címeket az oldal alján, a kapcsolati adatoknál találják.',
    },
    {
        date: 'Közlemény',
        title: 'Ovizsaru program',
        text: 'Óvodánk is részt vesz a BRFK által meghirdetett országos ovizsaru programban.',
    },
]

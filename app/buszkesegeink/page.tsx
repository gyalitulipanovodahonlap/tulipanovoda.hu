import Link from 'next/link'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Büszkeségeink',
    'A Gyáli Tulipán Óvoda csapatainak és gyerekeinek verseny- és pályázati eredményei 2010 és 2015 között.'
)

// Gyerek neve csak írásos szülői hozzájárulással kerülhet ide. Új év a lista elejére jön.
const years: { year: number; results: string[] }[] = [
    {
        year: 2015,
        results: [
            'Rajzpályázat, Gyáli Hulladékgazdálkodási Program: egy I., két II. és egy III. helyezés',
            '„A kis kenguru kalandjai”: a Halacska csoport gyerekeinek saját meséje, amelyet a DM pályázatára küldtek be',
        ],
    },
    {
        year: 2014,
        results: [
            '„Mi leszek, ha nagy leszek?” rajzpályázat: I. helyezés',
            '„Az év hüllője, a mocsári teknős” rajzpályázat: II. helyezés',
            '„Itt a farsang, áll a bál!” rajzpályázat: 13 oklevél',
            '„Forradalom 1848” rajzpályázat: három emléklap',
            'Házfórum.hu rajzpályázat: egy emléklap',
        ],
    },
    {
        year: 2012,
        results: ['Váltóverseny, Zrínyi Miklós Általános Iskola: II. helyezés, az óvoda csapata'],
    },
    {
        year: 2011,
        results: [
            'Váltóverseny, Zrínyi Miklós Általános Iskola: I. helyezés, az óvoda csapata',
            'Madarak-Fák napja vetélkedő, Liliom Óvoda: III. helyezés, a Fülesbagoly csapat',
            'Vecsési tanuszoda: 20 gyerek kapott „Kiváló Teljesítmény” diplomát',
        ],
    },
    {
        year: 2010,
        results: ['Váltóverseny, Zrínyi Miklós Általános Iskola: I. helyezés, a Csillag csoport'],
    },
]

export default function Page() {
    return (
        <ArticlePage>
            <p>
                Ezen az oldalon a 2010 és 2015 közötti verseny- és pályázati eredményeinket gyűjtöttük össze. Az óvoda címeit a{' '}
                <Link href='/megszerzett-cimeink/'>Megszerzett címeink</Link> oldalon találja.
            </p>
            {years.map(({ year, results }) => (
                <section key={year} className='mt-10'>
                    <h2>{year}</h2>
                    <ul>
                        {results.map((result) => (
                            <li key={result}>{result}</li>
                        ))}
                    </ul>
                </section>
            ))}
        </ArticlePage>
    )
}

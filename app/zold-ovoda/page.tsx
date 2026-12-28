import Link from 'next/link'
import { awards } from '@/data/home-data'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('Zöld óvoda', 'A Gyáli Tulipán Óvoda zöld címei, környezeti nevelése és zöld programjai.')

// A címek a data/home-data.ts listájából jönnek; ami onnan kikerül, itt sem jelenik meg.
const greenAwards = awards.filter(([image]) => ['orokos-zold-ovoda', 'madarbarat-ovoda'].includes(image))

const events = [
    'Takarítási világnap',
    'Állatok világnapja',
    'Víz világnapja',
    'Föld napja',
    'Madarak és fák napja',
    'Környezetvédelmi világnap',
]

export default function Page() {
    return (
        <ArticlePage>
            <h2>Zöld címeink</h2>
            <ul>
                {greenAwards.map(([image, title]) => (
                    <li key={image}>{title}</li>
                ))}
            </ul>
            <div className='my-6 flex flex-wrap items-center gap-8'>
                {greenAwards.map(([image]) => (
                    <img key={image} src={`/images/cimek/${image}.png`} alt='' className='block h-[130px] w-auto' />
                ))}
            </div>
            <p>
                Az összes címünket a <Link href='/megszerzett-cimeink/'>Megszerzett címeink</Link> oldalon találja.
            </p>
            <h2>Komposztálás és veteményeskert</h2>
            <p>
                Zöld Óvodaként korábban vállaltuk, hogy az udvarunkon komposztálót és veteményeskertet hozunk létre.
                Óvodapedagógusaink előadásokat tartottak a komposztálásról és az óvodakertről, hogy segítsék a tervezést.
            </p>
            <h2>Zöld programjaink az évben</h2>
            <ul>
                {events.map((event) => (
                    <li key={event}>{event}</li>
                ))}
            </ul>
            <p>2026-ban Föld hete projektet is tartottunk.</p>
        </ArticlePage>
    )
}

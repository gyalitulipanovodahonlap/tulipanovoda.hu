import Link from 'next/link'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Bemutatkozunk',
    'A Gyáli Tulipán Óvoda bemutatkozása: története, épülete, szakemberei, nevelési programja és rendezvényei.'
)

const events = [
    'Nyílt napok (évente két alkalommal)',
    'Őszi családi nap',
    'Takarítási világnap',
    'Népmese világnapja',
    'Zene világnapja',
    'Állatok világnapja',
    'Adventi munkadélután',
    'Télapó',
    'Advent és karácsony',
    'Közös szülői értekezlet a tanköteles korú gyerekek szüleinek',
    'Szakmai bemutató és konzultáció a leendő elsős tanítóknak',
    'Farsang',
    'Víz világnapja',
    'Húsvétozás',
    'Föld napja',
    'Pünkösdölés',
    'Anyák napja',
    'Biztonságos Óvoda hete',
    'Évzáró, óvodai búcsúk',
    'Csoportos kirándulások a szülőkkel',
    'Madarak és fák napja',
    'Gyereknap – Tavaszi Tulipánnap – óvodanyitogató',
    'Nemzeti összetartozás napja',
    'Környezetvédelmi világnap',
]

export default function Page() {
    return (
        <ArticlePage>
            <img
                src='/images/fobejarat.jpg'
                alt='A Tulipán Óvoda főbejárata'
                width='1200'
                height='730'
                className='mb-10 block h-auto w-full rounded-[20px]'
            />
            <h2>Az óvodánkról</h2>
            <p>
                Az óvodát Gyál Város Önkormányzata alapította. 2006. szeptember 1-jén nyitottuk meg kapuinkat, akkor még 175
                férőhellyel.
            </p>
            <p>
                2008-ban 264-re nőtt a férőhelyek száma. A 2008/2009-es nevelési évben egy, a 2009/2010-esben további két
                csoporttal bővültünk, így lett tíz csoportunk.
            </p>
            <p>
                2025. szeptember 1-jén új, gyógypedagógiai csoport indult nyolc gyerekkel. Ez a csoport autizmus spektrumzavarral
                élő gyerekeket fogad. Óvodánk így már összesen 308 gyereket tud fogadni.
            </p>
            <p>OM azonosító: 200771</p>
            <h2>Szakembereink</h2>
            <p>
                A gyerekekkel óvodapedagógusok és szakképzett dajkák foglalkoznak. Munkájukat főállású logopédus,
                fejlesztőpedagógus, pszichológus és gyógypedagógus egészíti ki.
            </p>
            <h2>Az épület és az udvar</h2>
            <p>
                Az óvodában tornaszoba, fejlesztőszobák, stúdió, orvosi szoba, konyha és irodák is vannak. A könyvtár a
                nevelőtestületi szobában kapott helyet. A közös rendezvényeket a hatalmas aulában tartjuk.
            </p>
            <p>A parkosított udvaron modern, biztonságos játékok várják a gyerekeket.</p>
            <h2>Hogyan nevelünk?</h2>
            <p>
                A Komplex Prevenciós Óvodai Program helyi változata szerint dolgozunk, ezért a megelőzés az első. A családi
                nevelést egészítjük ki, és minden gyereket a saját tempójában segítünk az iskoláig.
            </p>
            <p>
                Programunkban kiemelt szerepet kap a játék, a mozgás, a kultúra átadása és az egészséges életmódra nevelés. Minden
                nap kimegyünk az udvarra, és rugalmas napirend szerint élünk.
            </p>
            <h2>Nyitvatartás és szünetek</h2>
            <p>
                Az óvoda 6 és 18 óra között tart nyitva. Évente öt nevelés nélküli munkanapot tartunk, ezek dátumát az éves
                munkaterv tartalmazza.
            </p>
            <h2>Térítésmentes foglalkozások</h2>
            <p>
                A foglalkozásokat a <Link href='/szolgaltatasaink/'>Szolgáltatásaink</Link> oldalon mutatjuk be.
            </p>
            <h2>Rendezvényeink, programjaink</h2>
            <ul className='gap-x-10 @min-[560px]:columns-2'>
                {events.map((event) => (
                    <li key={event} className='break-inside-avoid'>
                        {event}
                    </li>
                ))}
            </ul>
        </ArticlePage>
    )
}

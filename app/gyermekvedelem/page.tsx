import { contact } from '@/data/home-data'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Gyermekvédelem',
    'Hogyan segítjük a gyerekeket és a családokat a Gyáli Tulipán Óvodában, kikkel működünk együtt, és kihez fordulhatnak a szülők?'
)

const [, officeEmail] = contact.emails[0]

export default function Page() {
    return (
        <ArticlePage>
            <p>
                A legfontosabb célunk, hogy megvédjük a gyerekeket, megóvjuk a testi-lelki egészségüket, és segítsük személyiségük
                kibontakozását.
            </p>
            <p>
                Szeretnénk, ha minden gyerek szívesen járna óvodába, és szeretné a társait és a felnőtteket, akik nevelik. A
                családok helyzetét is igyekszünk megismerni, hogy nehéz időszakban segíteni tudjunk.
            </p>
            <h2>Miben segítünk?</h2>
            <ul>
                <li>
                    A foglalkozásokat és a fejlesztést a gyerekek képességeihez, fejlődési üteméhez és családi hátteréhez
                    igazítjuk.
                </li>
                <li>Ha egy gyereknek felzárkózásra van szüksége, a családnak is segítünk a fejlesztésében.</li>
                <li>
                    A kiemelten tehetséges gyerekeket tehetséggondozó műhelyekkel támogatjuk, és egyéni lehetőségeket is keresünk
                    nekik.
                </li>
                <li>Ha egy család nehéz élethelyzetbe kerül, a megfelelő segítő szervezetek bevonásával támogatjuk.</li>
            </ul>
            <h2>Szakembereink</h2>
            <p>
                Az óvodapedagógusok munkáját fejlesztőpedagógus, logopédus és pszichológus segíti. Tanácsaikkal és előadásaikkal a
                szülőket is támogatják.
            </p>
            <h2>Kikkel működünk együtt?</h2>
            <ul>
                <li>a védőnői szolgálattal,</li>
                <li>a gyermekorvosokkal,</li>
                <li>a gyermekjóléti szolgálattal,</li>
                <li>a családsegítővel.</li>
            </ul>
            <h2>Bizalmasan kezeljük a problémákat</h2>
            <p>
                A gyerekek személyiségi jogait tiszteletben tartjuk, ezért a problémákat mindig bizalmasan kezeljük. Ha egy gyerek
                védelme érdekében szükséges, az óvoda vezetőjével együttműködve jelzést teszünk az illetékes szervnek.
            </p>
            <h2>Kihez fordulhat?</h2>
            <p>
                Ha kérdése van, vagy segítségre van szüksége, szülői értekezleten és fogadóórán is beszélhet velünk. Az óvoda
                titkárságán keresztül is elérhet minket:
            </p>
            <ul>
                <li>
                    telefonon: <a href={contact.phoneHref}>{contact.phone}</a>
                </li>
                <li>
                    e-mailben: <a href={`mailto:${officeEmail}`}>{officeEmail}</a>
                </li>
            </ul>
        </ArticlePage>
    )
}

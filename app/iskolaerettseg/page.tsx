import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Iskolaérettség',
    'Mitől iskolaérett egy gyerek? A testi fejlettség, az érzékszervek, a mozgás, a beszéd és a feladattudat szerepe az iskolakezdésben.'
)

export default function Page() {
    return (
        <ArticlePage>
            <h1 className='mb-4 text-[clamp(30px,3.2vw,50px)] leading-[1.1] text-balance text-brand'>Iskolaérettség</h1>
            <h2>MI IS ISKOLÁBA KÉSZÜLÜNK</h2>
            <img
                src='/images/iskolaerettseg/iskolaba_1.png'
                alt='Gyerekek egy nagy földgömb körül festenek és ragasztanak'
                width='887'
                height='877'
                className='mx-auto my-8 block h-auto max-w-full'
            />
            <h2>Az iskolaérettség kritériumai</h2>
            <img
                src='/images/iskolaerettseg/iskolaba_2.png'
                alt='Hátizsákos iskolások ABC-s építőkockákon'
                width='535'
                height='368'
                loading='lazy'
                className='mx-auto my-8 block h-auto max-w-full'
            />
            <h2>Testi adottságok, testi fejlettség:</h2>
            <p>
                A gyermeknek megfelelő testi fejlettséggel kell rendelkezni az iskolakezdéshez azért, hogy az iskolában
                tapasztalható megnövekedett fizikai és mentális kihívásokkal gond nélkül szembe tudjon nézni.
            </p>
            <h2>Jól működő érzékszervek:</h2>
            <p>
                A megfelelően működő érzékszervek alapvető fontosságúak ahhoz, hogy a gyermek a korának megfelelően tudjon
                fejlődni. Az iskolában az olvasás és írás megtanulásához alapvető fontosságú, hogy a látásunk és a hallásunk jól
                működjön. Sok esetben tapasztalható, hogy egy-egy viselkedési vagy tanulási nehézségekkel küzdő gyermeknél egy
                szemészeti, vagy egy hallásával kapcsolatos probléma áll a háttérben. EZÉRT NAGYON FONTOSAK A FOLYAMATOS ÉS
                RENDSZERES SZŰRŐVIZSGÁLATOK. Ha már egy kis gyanújel is felmerül a szülőben, hogy valami problémát okoz a
                gyermekének, azonnal érdemes a gyermeket kivizsgálni.
            </p>
            <img
                src='/images/iskolaerettseg/iskolaba_3.png'
                alt='Két gyerek egy repülő könyvön'
                width='397'
                height='264'
                loading='lazy'
                className='mx-auto my-8 block h-auto max-w-full'
            />
            <h3>Gestalt látás</h3>
            <p>
                Az olvasáshoz feltétlenül szükséges képesség, ettől függ, hogy a gyermek képes-e a részeket egészként értelmezni.
                A későbbiekben, ha összeolvasási nehézséget tapasztalunk és a gyermek nehezen olvassa ki a szavakat, a problémát
                akár ez is okozhatja.
            </p>
            <h3>Alak-háttér megkülönböztetés</h3>
            <p>
                Ahhoz, hogy a gyermek az információk tengeréből a számára fontos pontokat ki tudja szűrni, az alak háttér
                megkülönböztetésének képessége szükséges. Ennek hiánya okozhatja azt, hogy a gyermek nem tud koncentrálni, hogy
                figyelme szétszórt, minden eltereli a gondolatait.
            </p>
            <h3>Szín, forma, alak állandóság</h3>
            <p>
                Olvasáshoz és betűfelismeréshez szükséges képesség. Fejletlensége okozza, hogy a gyermek nem tudja
                megkülönböztetni a kis és a nagybetűket, nem tud nyomtatott írásról írottra átfordítani szavakat, betűtévesztő
                lesz, vagy nem tud helyesen írni. Nélkülözhetetlen ahhoz, hogy a gyermek felismerje az azonosságot, mely a betűk
                megtanulásához szükséges. Ez teszi lehetővé, hogy a szövegkörnyezetből be tudja azonosítani a különböző betűket,
                ezáltal folyékonyan olvasson.
            </p>
            <h3>Auditív figyelem</h3>
            <p>
                Ha a hallás rendben van, a gyermek képes az egyes hangokat elkülöníteni, beszédészlelése megfelelő lesz, ezáltal
                megérti és kódolni tudja a hallott információkat, melyek egész nap érik őt.
            </p>
            <h3>Analizálás-szintetizálás</h3>
            <p>
                Előfeltétele az olvasás és írás megtanulásának. Azt jelenti, képes-e a gyermek a szavakat hangokra bontva, majd
                hangokból új szavakat alkotni. Ennek hiányában fennállhat a nehézkes olvasás és a helytelen írás.
            </p>
            <img
                src='/images/iskolaerettseg/iskolaba_4.png'
                alt='Két gyerek egy ceruza alakú autóban'
                width='327'
                height='254'
                loading='lazy'
                className='mx-auto my-8 block h-auto max-w-full'
            />
            <h2>Finommozgások és nagymozgások</h2>
            <p>
                A mozgás legalább olyan fontos az iskolaérettség szempontjából, ha nem fontosabb, mint az érzékszervek egészséges
                és jó működése. Fontos az elemi mozgásminták (nagymozgások) összerendezettsége, a mozgáskoordináció, hogy a
                gyermek mozdulatai folyamatosak, előre tervezettek, és jól kivitelezettek legyenek.
            </p>
            <p>
                A finommozgások megléte és praktikus használata szintén fontos feltétel az iskolában való jó teljesítőképességhez.
                A vállövnek, a könyököknek, a csuklóknak, ujjaknak mozgékonynak, függetlennek kell lenniük. A szem-kéz
                koordinációnak jól kell működnie.
            </p>
            <p>
                Fontos a keresztcsatornák szerepe is, hiszen a gyermek ezek segítségével tudja egymástól függetlenül mozgatni a
                végtagjait. Ha nem történik meg a függetlenedés, a gyermek nem fog tudni csak a „kezével” írni, bele fogja vinni
                az egész testét az írás mozdulatába, az idegrendszere fölöslegesen többször annyit fog dolgozni, mint az valójában
                tenné, ezzel terhelve a gyermeket nap, mint nap.
            </p>
            <h2>Téri tájékozódás és dominancia</h2>
            <p>
                A térirányok felismerése síkban és térben elengedhetetlen feltétele az olvasás és az írás megtanulásának. Fontos a
                sorrend, mind fogalom megismerésében, illetve abban hogy az irányok ismeretével bármikor képes legyen gyors és
                hirtelen irányváltoztatásokra.
            </p>
            <p>
                Fontos hogy az iskolába kerülő gyermeknél már kialakult kezességről beszélhessünk (jobb vagy bal kezes). A
                dominancia ki nem alakulása súlyos következményekhez vezethet. Beszédzavarokhoz, gyenge beszédhalláshoz, olvasási,
                számolási, írási nehézségekhez.
            </p>
            <h2>Beszéd</h2>
            <p>
                A beszéd a legfontosabb kommunikációs eszközünk, így iskolakezdésre minden gyermeknek kifejezően, összefüggően, és
                grammatikailag helyesen kell beszélnie. A szabad beszéd mellett fontos hogy párbeszédet tudjon folytatni másokkal,
                illetve az is hogy több összefüggő mondatban egy látott képről mesélni tudjon.
            </p>
            <h2>Feladattudat, kudarctűrés</h2>
            <p>
                A nagycsoport végére minden gyermekben kialakul a feladattudat, ami azt jelenti, tudja, hogy az óvodában, otthon
                vagy a nagyszülőknél is elvárnak tőle bizonyos dolgokat, ami az ő feladata, neki kell elvégeznie. Ez nagyon
                fontos, hisz az iskolában feladathelyzetből feladathelyzetbe kerül, ahol állandóan teljesítenie kell.
            </p>
            <p>
                <strong>
                    <em>Sok sikert kívánunk minden gyermeknek és szülőnek az iskolakezdéshez!</em>
                </strong>
            </p>
            <p>Játék ötletek:</p>
            <p>
                <a href='http://www.kolyokoldal.lapunk.hu/'>www.kolyokoldal.lapunk.hu</a>
            </p>
            <p>
                <a href='http://www.jatsszunk-egyutt.hu/'>www.jatsszunk-egyutt.hu</a>
            </p>
        </ArticlePage>
    )
}

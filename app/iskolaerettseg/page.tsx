import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Iskolaérettség',
    'Mitől iskolaérett egy gyerek? A testi fejlettség, az érzékszervek, a mozgás, a beszéd és a feladattudat szerepe az iskolakezdésben.'
)

export default function Page() {
    return (
        <ArticlePage>
            <p>Mi is iskolába készülünk! Ezen az oldalon az iskolaérettség kritériumait foglaljuk össze.</p>
            <h2>Testi fejlettség</h2>
            <p>
                Az iskolakezdéshez megfelelő testi fejlettség kell, hogy a gyerek gond nélkül megbirkózzon a megnövekedett fizikai
                és mentális kihívásokkal.
            </p>
            <h2>Jól működő érzékszervek</h2>
            <p>
                A jól működő érzékszervek alapvetően fontosak ahhoz, hogy a gyerek a korának megfelelően fejlődjön. Az olvasás és
                az írás megtanulásához különösen fontos a jó látás és hallás.
            </p>
            <p>
                A viselkedési vagy tanulási nehézségek hátterében sokszor szemészeti vagy hallásprobléma áll.{' '}
                <strong>Ezért nagyon fontosak a folyamatos és rendszeres szűrővizsgálatok.</strong> Ha a szülőben akár csak a
                gyanú is felmerül, hogy valami gondot okoz a gyermekének, érdemes azonnal kivizsgáltatni.
            </p>
            <h3>Gestalt látás</h3>
            <p>
                Az olvasáshoz feltétlenül szükséges képesség: ettől függ, hogy a gyerek egészként tudja-e értelmezni a részeket.
                Ha később nehezen megy az összeolvasás, és a gyerek nehezen olvassa ki a szavakat, akár ez is okozhatja.
            </p>
            <h3>Alak-háttér megkülönböztetés</h3>
            <p>
                Ez a képesség segít kiszűrni a sok információból azt, ami a gyereknek fontos. A hiánya okozhatja, hogy a gyerek
                nem tud koncentrálni, szétszórt, és minden eltereli a figyelmét.
            </p>
            <h3>Szín-, forma- és alakállandóság</h3>
            <p>
                Az olvasáshoz és a betűfelismeréshez szükséges képesség. Segítségével a gyerek felismeri az azonosságot, ami a
                betűk megtanulásához nélkülözhetetlen. Így a szövegkörnyezetben is azonosítani tudja a betűket, és folyékonyan
                olvas.
            </p>
            <p>
                Ha ez a képesség fejletlen, a gyerek nem tudja megkülönböztetni a kis- és nagybetűket, nem tudja a nyomtatott
                szavakat írottra átírni, téveszti a betűket, vagy nem tud helyesen írni.
            </p>
            <h3>Auditív figyelem</h3>
            <p>
                Ha a hallás rendben van, a gyerek el tudja különíteni az egyes hangokat, és megfelelő lesz a beszédészlelése. Így
                megérti és fel tudja dolgozni azt a sok információt, amelyet egész nap hall.
            </p>
            <h3>Analizálás-szintetizálás</h3>
            <p>
                Az olvasás és az írás megtanulásának előfeltétele. Azt jelenti, hogy a gyerek hangokra tudja bontani a szavakat,
                majd a hangokból új szavakat tud alkotni. Ennek hiányában nehézkes lehet az olvasás és hibás az írás.
            </p>
            <h2>Finommozgások és nagymozgások</h2>
            <p>
                A mozgás legalább olyan fontos az iskolaérettséghez, mint az érzékszervek jó működése, ha nem fontosabb. Lényeges,
                hogy az elemi mozgásminták (nagymozgások) összerendezettek legyenek, a gyerek mozdulatai pedig folyamatosak, előre
                tervezettek és jól kivitelezettek.
            </p>
            <p>
                A jó iskolai teljesítményhez a finommozgások is kellenek. A vállövnek, a könyöknek, a csuklónak és az ujjaknak
                mozgékonynak és egymástól függetlennek kell lenniük, a szem-kéz koordinációnak pedig jól kell működnie.
            </p>
            <p>
                A keresztcsatornák segítségével tudja a gyerek egymástól függetlenül mozgatni a végtagjait. Ha ez a függetlenedés
                nem történik meg, nem csak a kezével ír, hanem az egész testét bevonja a mozdulatba. Az idegrendszere ilyenkor a
                szükségesnél többször annyit dolgozik, és ez nap mint nap terheli.
            </p>
            <h2>Téri tájékozódás és dominancia</h2>
            <p>
                Az olvasás és az írás megtanulásának elengedhetetlen feltétele, hogy a gyerek síkban és térben is felismerje az
                irányokat. Fontos, hogy ismerje a sorrend fogalmát, és az irányok ismeretében bármikor gyorsan irányt tudjon
                váltani.
            </p>
            <p>
                Az iskolába lépő gyereknél már fontos a kialakult kezesség (jobb vagy bal). Ha a dominancia nem alakul ki, annak
                súlyos következményei lehetnek: beszédzavar, gyenge beszédhallás, valamint olvasási, számolási és írási
                nehézségek.
            </p>
            <h2>Beszéd</h2>
            <p>
                A beszéd a legfontosabb kommunikációs eszközünk. Iskolakezdésre minden gyereknek kifejezően, összefüggően és
                nyelvtanilag helyesen kell beszélnie. Fontos az is, hogy párbeszédet tudjon folytatni másokkal, és több összefüggő
                mondatban tudjon mesélni egy képről.
            </p>
            <h2>Feladattudat, kudarctűrés</h2>
            <p>
                A nagycsoport végére minden gyerekben kialakul a feladattudat. Tudja, hogy az óvodában, otthon és a nagyszülőknél
                is vannak feladatai, amelyeket neki kell elvégeznie. Ez azért nagyon fontos, mert az iskolában egyik
                feladathelyzetből a másikba kerül, és állandóan teljesítenie kell.
            </p>
            <p>Sok sikert kívánunk minden gyereknek és szülőnek az iskolakezdéshez!</p>
        </ArticlePage>
    )
}

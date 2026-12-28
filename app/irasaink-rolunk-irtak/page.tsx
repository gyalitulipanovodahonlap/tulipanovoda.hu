import { contact } from '@/data/home-data'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Írásaink, rólunk írták',
    'Miről szólnak a Gyáli Tulipán Óvoda korábbi írásai? Rövid összefoglalók a beszoktatásról, a gyerekek kívánságairól és az óvodáról szóló újságcikkekről.'
)

const [, officeEmail] = contact.emails[0]

// Summaries only: the full texts need permission, see scratch/issues/10-irasaink-rolunk-irtak.md.
export default function Page() {
    return (
        <ArticlePage>
            <p>
                A régi honlapunkon több írás is megjelent az óvodai életről és a gyereknevelésről. Itt röviden összefoglaljuk,
                miről szólnak.
            </p>
            <h2>Beszoktatás a Halacska csoportban</h2>
            <p>
                Az írás egy hároméves gyerekekkel induló kiscsoport első heteiről szól. Leírja, hogyan segítette a kezdést a
                szeptember előtti családlátogatás, a szülőkkel való beszélgetés, a bábozás és a gyurmázás. Azt is bemutatja, hogy
                nem minden gyereknek ugyanaz segít: van, akinek jó, ha eleinte vele marad az anyukája, másnak könnyebb nélküle.
            </p>
            <h2>„Kicsi vagyok én, majd meg növök én…”</h2>
            <p>
                Ez az írás arról szól, milyen érzésekkel jár a beszoktatás a gyereknek és a szülőnek. A reggeli búcsú eleinte
                mindkettőjüknek nehéz lehet, de a szülő kételyei is eloszlanak, amikor a gyerek megnyugszik és jól érzi magát a
                csoportban. Néhány szülő a saját tapasztalatát is megosztotta benne.
            </p>
            <h2>Egy gyerek üzenete</h2>
            <p>
                Tíz kívánság, amelyet egy gyerek nevében fogalmaztak meg a szülőknek. Időt, bizalmat, szeretetet és megbocsátást
                kér, és azt, hogy a szülei figyeljenek rá, beszélgessenek vele, és ne hasonlítsák másokhoz. A szöveg szerzőjét nem
                ismerjük.
            </p>
            <h2>Újságcikkek az óvodáról</h2>
            <p>
                Az óvodáról újságcikkek is megjelentek. A régi honlapunkon főként 2006 és 2010 közötti cikkek képei voltak
                láthatók.
            </p>
            <h2>Elolvasná valamelyik írást?</h2>
            <p>Ha egy írás teljes szövege érdekli, kérjük, érdeklődjön a titkárságon:</p>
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

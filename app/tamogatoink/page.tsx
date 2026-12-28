import { contact, foundation } from '@/data/home-data'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Támogatóink',
    'Köszönjük a Gyáli Tulipán Óvoda támogatóinak a segítséget! Így támogathatja Ön is az óvodát: adója 1%-ával vagy más felajánlással.'
)

const [, officeEmail] = contact.emails[0]

// Támogató neve csak az ő hozzájárulásával kerülhet ki az oldalra.
export default function Page() {
    return (
        <ArticlePage>
            <h2>Köszönjük a segítséget!</h2>
            <p>
                Az évek során szülők, családok és cégek is segítették óvodánkat. Hálásan köszönjük mindenkinek, aki ajándékkal
                vagy a munkájával örömet szerzett a gyerekeknek.
            </p>
            <p>Korábban többek között ezeket kaptuk:</p>
            <ul>
                <li>játékokat,</li>
                <li>gyümölcsöt az őszi Tulipán napra,</li>
                <li>mesekönyveket,</li>
                <li>akváriumokat a csoportoknak,</li>
                <li>madáretetőt,</li>
                <li>fából készült bútort és irattartókat,</li>
                <li>mozgásfejlesztő eszközöket.</li>
            </ul>
            <h2>Hogyan segíthet Ön is?</h2>
            <h3>Adója 1%-ával</h3>
            <p>Szívesen fogadjuk adója 1%-ának felajánlását óvodánk alapítványa javára:</p>
            <ul>
                <li>
                    Kedvezményezett: <strong>{foundation.name}</strong>
                </li>
                <li>
                    Adószám: <strong className='whitespace-nowrap'>{foundation.taxNumber}</strong>
                </li>
            </ul>
            <h3>Más felajánlással</h3>
            <p>Ha mással segítene, kérjük, előtte egyeztessen az óvoda titkárságával:</p>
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

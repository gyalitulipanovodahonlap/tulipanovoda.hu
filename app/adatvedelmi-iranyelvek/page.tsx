import ContentPage, { articleStyles } from '@/components/content-page/content-page'
import { contact } from '@/data/home-data'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('Adatvédelmi irányelvek', 'Milyen adatokat kezel a Gyáli Tulipán Óvoda honlapja.')

// TERVEZET: közzététel előtt az óvodának ellenőriznie és jóváhagynia kell. Lásd README.md.
export default function Privacy() {
    const [, office] = contact.emails[0]
    return (
        <ContentPage>
            <div className={articleStyles}>
                <h2>Ki kezeli az adatokat?</h2>
                <p>
                    A honlapot a Gyáli Tulipán Óvoda működteti (OM azonosító: 200771). Cím: {contact.address} Telefon:{' '}
                    <a href={contact.phoneHref}>{contact.phone}</a>. E-mail: <a href={`mailto:${office}`}>{office}</a>.
                </p>
                <h2>Sütik és követés</h2>
                <p>
                    A honlap nem használ sütiket, látogatottságmérést, hirdetési követőkódot vagy beágyazott külső tartalmat. A
                    betűkészletet és a képeket is a saját tárhelyünkről töltjük be.
                </p>
                <h2>Tárhelyszolgáltató</h2>
                <p>
                    Az oldalt a Cloudflare szolgálja ki. Az oldal megnyitásakor a Cloudflare technikai adatokat, például IP-címet
                    és böngészőadatokat kezelhet a biztonságos működéshez. Részletek:{' '}
                    <a href='https://www.cloudflare.com/privacypolicy/'>Cloudflare adatvédelmi tájékoztató</a> (angolul).
                </p>
                <h2>Ha ír vagy telefonál nekünk</h2>
                <p>A honlapon nincs űrlap. Ha e-mailt küld vagy telefonál, a megadott adatait az ügye intézéséhez használjuk.</p>
                <p>
                    Ha Önről vagy gyermekéről talál fényképet vagy adatot a honlapon, és szeretné, hogy levegyük, írjon vagy
                    telefonáljon az óvoda irodájának a fenti elérhetőségeken.
                </p>
                <h2>Az Ön jogai</h2>
                <p>
                    Kérheti az adataihoz való hozzáférést, azok helyesbítését, törlését vagy kezelésük korlátozását, és
                    tiltakozhat az adatkezelés ellen. Panaszával a Nemzeti Adatvédelmi és Információszabadság Hatósághoz is
                    fordulhat: <a href='https://www.naih.hu/'>naih.hu</a>.
                </p>
            </div>
        </ContentPage>
    )
}

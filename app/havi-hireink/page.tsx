import ContentPage from '@/components/content-page/content-page'
import { pageMetadata } from '@/lib/page-metadata'
import NewsletterViewer from '@/components/newsletter-viewer/newsletter-viewer'
import { newsletters } from '@/data/newsletter-data'

export const metadata = pageMetadata(
    'Tulipán Hírmondó',
    'A Gyáli Tulipán Óvoda havi hírei: minden lapszámban egy-egy csoport számol be a hónapjáról.'
)

export default function Page() {
    return (
        <ContentPage fill>
            <p className='mb-5 max-w-[760px] text-lg'>
                A Tulipán Hírmondó az óvoda havi hírlevele. Minden számában egy-egy csoport meséli el, mi történt náluk abban a
                hónapban. Elsőként a legfrissebb szám látható; a korábbiakat a hónap kiválasztásával nyithatja meg.
            </p>
            <NewsletterViewer issues={newsletters} />
        </ContentPage>
    )
}

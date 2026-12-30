import ContentPage from '@/components/content-page/content-page'
import GalleryEvents from '@/components/gallery-events/gallery-events'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('Eseményeink képekben', 'A Gyáli Tulipán Óvoda ünnepei, projektjei és programjai.')

export default function Page() {
    return (
        <ContentPage wide>
            <GalleryEvents />
        </ContentPage>
    )
}

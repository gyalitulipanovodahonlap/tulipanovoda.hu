import ContentPage from '@/components/content-page/content-page'
import { pageMetadata } from '@/lib/page-metadata'
import AwardBadges from '@/components/award-badges/award-badges'

export const metadata = pageMetadata('Megszerzett címeink', 'A Gyáli Tulipán Óvoda által elnyert címek.')

export default function Page() {
    return (
        <ContentPage>
            <AwardBadges showNames />
        </ContentPage>
    )
}

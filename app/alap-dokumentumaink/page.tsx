import ContentPage from '@/components/content-page/content-page'
import { pageMetadata } from '@/lib/page-metadata'
import DocumentList from '@/components/document-list/document-list'
import { coreDocuments } from '@/data/documents-data'

export const metadata = pageMetadata(
    'Alap dokumentumaink',
    'A Gyáli Tulipán Óvoda munkaterve, pedagógiai programja, házirendje, közzétételi listája és szabályzatai.'
)

export default function Page() {
    return (
        <ContentPage>
            <DocumentList items={coreDocuments} />
        </ContentPage>
    )
}

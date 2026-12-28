import ContentPage from '@/components/content-page/content-page'
import { pageMetadata } from '@/lib/page-metadata'
import DocumentList from '@/components/document-list/document-list'
import { documents, mealFeeNote } from '@/data/documents-data'

export const metadata = pageMetadata('Ebéd', 'Étkezési díjak, nyilatkozatok és étkezési tájékoztatók a Gyáli Tulipán Óvodában.')

export default function Page() {
    return (
        <ContentPage>
            <p className='mb-8 max-w-[760px] text-lg'>{mealFeeNote}</p>
            <DocumentList
                items={[
                    documents.etkezesiDij,
                    documents.atutalasos,
                    documents.ingyenes,
                    documents.specialis,
                    documents.ingyenesTajekoztato,
                ]}
            />
        </ContentPage>
    )
}

import ContentPage, { articleStyles } from '@/components/content-page/content-page'
import { pageMetadata } from '@/lib/page-metadata'
import DocumentList from '@/components/document-list/document-list'
import { workGroupDocuments } from '@/data/documents-data'

export const metadata = pageMetadata(
    'Munkaközösségeink',
    'A Gyáli Tulipán Óvoda munkaközösségei: szakemberek, akik a pedagógusokat és a szülőket is segítik.'
)

export default function Page() {
    return (
        <ContentPage>
            <div className={articleStyles}>
                <p>
                    Óvodánk fejlesztőpedagógusa, logopédusa és pszichológusa 2023-ban Segítő Munkaközösséget alakított.
                    Tanácsaikkal, előadásaikkal és pedagógiai módszereikkel az óvodapedagógusokat és a szülőket is támogatják.
                </p>
                <h2>Dokumentum</h2>
            </div>
            <DocumentList items={workGroupDocuments} />
        </ContentPage>
    )
}

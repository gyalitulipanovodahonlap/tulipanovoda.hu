import ContentPage from "../content-page";
import { pageMetadata } from "../page-contents";
import DocumentList from "../document-list";
import { coreDocuments } from "../documents-data";

export const metadata = pageMetadata("Alap dokumentumaink", "A Gyáli Tulipán Óvoda munkaterve, pedagógiai programja, házirendje, közzétételi listája és szabályzatai.");

export default function Page() {
  return <ContentPage title="Alap dokumentumaink">
    <DocumentList items={coreDocuments} />
  </ContentPage>;
}

import ContentPage from "../content-page";
import { pageMetadata } from "../page-contents";
import DocumentList from "../document-list";
import { documents, mealFeeNote } from "../documents-data";

export const metadata = pageMetadata("Ebéd", "Étkezési díjak, nyilatkozatok és étkezési tájékoztatók a Gyáli Tulipán Óvodában.");

export default function Page() {
  return <ContentPage title="Ebéd">
    <p className="mb-8 max-w-[760px] text-lg">{mealFeeNote}</p>
    <DocumentList items={[documents.etkezesiDij, documents.atutalasos, documents.ingyenes, documents.specialis, documents.ingyenesTajekoztato]} />
  </ContentPage>;
}

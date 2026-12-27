import ContentPage, { articleStyles } from "../content-page";
import { pageMetadata } from "../page-contents";
import DocumentList from "../document-list";
import { workGroupDocuments } from "../documents-data";

export const metadata = pageMetadata("Munkaközösségeink", "A Gyáli Tulipán Óvoda munkaközösségei: szakemberek, akik a pedagógusokat és a szülőket is segítik.");

export default function Page() {
  return <ContentPage title="Munkaközösségeink">
    <div className={articleStyles}>
      <p>Óvodánk fejlesztőpedagógusa, logopédusa és pszichológusa 2023-ban Segítő Munkaközösséget alakított. Tanácsaikkal, előadásaikkal és pedagógiai módszereikkel az óvodapedagógusokat és a szülőket is támogatják.</p>
      <h2>Dokumentum</h2>
    </div>
    <DocumentList items={workGroupDocuments} />
  </ContentPage>;
}

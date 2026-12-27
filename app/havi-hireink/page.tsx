import ContentPage from "../content-page";
import { pageMetadata } from "../page-contents";
import DocumentList from "../document-list";
import { newsletters } from "../newsletter-data";

export const metadata = pageMetadata("Tulipán Hírmondó", "A Gyáli Tulipán Óvoda havi hírei: minden lapszámban egy-egy csoport számol be a hónapjáról.");

export default function Page() {
  return <ContentPage title="Tulipán Hírmondó">
    <p className="mb-8 max-w-[760px] text-lg">A Tulipán Hírmondó az óvoda havi hírlevele. Minden számában egy-egy csoport meséli el, mi történt náluk abban a hónapban. A lista elején a legfrissebb szám áll.</p>
    <DocumentList items={newsletters} />
  </ContentPage>;
}

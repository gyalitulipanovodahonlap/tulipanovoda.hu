import ContentPage from "../content-page";
import { pageMetadata } from "../page-contents";
import { AwardBadges } from "../home-sections";

export const metadata = pageMetadata("Megszerzett címeink", "A Gyáli Tulipán Óvoda által elnyert címek.");

export default function Page() {
  return <ContentPage title="Megszerzett címeink">
    <AwardBadges showNames />
  </ContentPage>;
}

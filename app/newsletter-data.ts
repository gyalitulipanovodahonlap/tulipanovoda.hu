import type { SiteDocument } from "./documents-data";

// `pdf`: a fájl útvonala a public/wp-content/uploads/ mappán belül. Ha nincs megadva, a lapszám link nélkül látszik.
// `missing: true`: a PDF neve ismert, de a fájl még nincs a helyén. Ha odakerült, csak ezt a jelölést kell törölni a sorából.
// Közzététel előtt: a lapszámokban gyerekek fényképei és munkatársak nevei vannak, ehhez hozzájárulás kell.
type Issue = { month: string; group: string; pdf?: string; missing?: true };

// A legfrissebb lapszám van elöl; az új a lista elejére kerül.
const issues: Issue[] = [
  { month: "2026. június", group: "Méhecske", pdf: "2026/09/Tulipan-Hirek_Junius_Mehecske-csoport.pdf", missing: true },
  { month: "2026. május", group: "Napocska", pdf: "2026/09/Tulipan-Hirek-Napocska-csoport-Majus.pdf", missing: true },
  { month: "2026. április", group: "Pillangó", pdf: "2026/09/Tulipan-Hirek_Pillango-csoport_Aprilis.pdf", missing: true },
  { month: "2026. március", group: "Napraforgó", pdf: "2026/09/Tulipan-Hirek_Napraforgo-csoport_marcius.pdf", missing: true },
  { month: "2026. február", group: "Katica", pdf: "2026/09/Tulipan-Hirek_Katica-csoport_Februar_pdf.pdf", missing: true },
  { month: "2026. január", group: "Halacska" }, // A régi oldalon sem volt PDF-je.
  { month: "2025. december", group: "Őzike", pdf: "2026/01/Tulipan-Hirek-Ozike-csoport-December.pdf", missing: true },
  { month: "2025. november", group: "Maci", pdf: "2025/12/Tulipan-Hirek-Maci-csoport-November2.pdf", missing: true },
  { month: "2025. október", group: "Virág", pdf: "2025/11/Tulipan-hirek-Virag-csoport-Oktober.pdf", missing: true },
  { month: "2025. szeptember", group: "Delfin", pdf: "2025/11/Tulipan-hirek-Delfin-csoport-Szeptember.pdf", missing: true },
];

export const newsletters: SiteDocument[] = issues.map(({ month, group, pdf, missing }) => ({
  title: month,
  note: `${group} csoport`,
  href: pdf ? `/wp-content/uploads/${pdf}` : "",
  missing: missing || !pdf ? true : undefined,
}));

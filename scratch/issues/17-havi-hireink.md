# 17. Tulipán Hírmondó

- **Útvonal:** `/havi-hireink/`
- **Kód:** [app/havi-hireink/page.tsx](../../app/havi-hireink/page.tsx)
- **Állapot:** A lista és kilenc PDF kész, a 2026. januári számra és az óvoda válaszaira vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Havi Híreink _ Tulipán Óvoda.html`

## Kiinduló állapot

Az oldalon a `ComingSoon` szöveg látható, pedig a főoldal két helyen is ide vezet. A mentésben tíz lapszám szerepel, 2025 szeptemberétől 2026 júniusáig.

## Mi van meg?

Mind a 31 oldalkép megvan bélyegképként (400×284) a `/Users/viktor/Downloads/tulipanovi/Havi Híreink _ Tulipán Óvoda_files/` mappában, de ezek csak kivágatok az oldalak közepéből (2026-12-24-i javítás: a rajtuk lévő szöveg olvasható, az arcok felismerhetők). A teljes méretű képek és a PDF-ek hiányoznak.

| Hónap | Csoport | Oldalkép | PDF a `wp-content/uploads/` alatt |
| --- | --- | --- | --- |
| 2026. június | Méhecske | 3 | `2026/09/Tulipan-Hirek_Junius_Mehecske-csoport.pdf` |
| 2026. május | Napocska | 3 | `2026/09/Tulipan-Hirek-Napocska-csoport-Majus.pdf` |
| 2026. április | Pillangó | 4 | `2026/09/Tulipan-Hirek_Pillango-csoport_Aprilis.pdf` |
| 2026. március | Napraforgó | 3 | `2026/09/Tulipan-Hirek_Napraforgo-csoport_marcius.pdf` |
| 2026. február | Katica | 3 | `2026/09/Tulipan-Hirek_Katica-csoport_Februar_pdf.pdf` |
| 2026. január | Halacska | 3 | **a régi oldalon sincs PDF** |
| 2025. december | Őzike | 3 | `2026/01/Tulipan-Hirek-Ozike-csoport-December.pdf` |
| 2025. november | Maci | 3 | `2025/12/Tulipan-Hirek-Maci-csoport-November2.pdf` |
| 2025. október | Virág | 3 | `2025/11/Tulipan-hirek-Virag-csoport-Oktober.pdf` |
| 2025. szeptember | Delfin | 3 | `2025/11/Tulipan-hirek-Delfin-csoport-Szeptember.pdf` |

Vigyázat: a régi oldalon két PDF-link rossz helyre csúszott. A decemberi a novemberi cím alatt, az októberi a szeptemberi cím alatt áll. A fenti táblázat már a fájlnevek szerint párosít.

## Teendők

- [ ] A kilenc PDF bekerül a `public/wp-content/uploads/` mappába, változatlan néven.
- [ ] A januári számhoz PDF-et kérünk az óvodától, vagy a három teljes méretű oldalképet.
- [ ] Külön adatfájl készül (például `data/newsletter-data.ts`): hónap, csoport, PDF, borítókép. Új lapszám egyetlen bejegyzéssel felvehető, a lista elejére.
- [ ] Az oldalon lapszámonként egy kártya van: borítókép, hónap, csoport neve és „Megnyitás (PDF)” link.
- [x] A legfrissebb szám van elöl.
- [ ] A borítókép alternatív szövege például: „Tulipán Hírmondó, 2026. június, Méhecske csoport”.
- [x] A [README.md](../../README.md) táblázatába bekerül, hol lehet új lapszámot felvenni.

## Kérdések az óvodához

- [ ] Megjelentek-e a 2026 szeptembere utáni számok? A mentésben a júniusi a legfrissebb.
- [ ] Szerepel-e a lapszámokban gyerek neve vagy fényképe, és van-e hozzá hozzájárulás? Szerepel: a bélyegképeken gyerekek felismerhető fényképei és munkatársak nevei látszanak. A hozzájárulásról az óvodának kell nyilatkoznia.

## Kész, ha

- Minden megjelenített lapszám megnyitható és olvasható, és a hónap a jó PDF-hez tartozik.

## Lezáráskor

- [x] A `/havi-hireink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Az oldalon rövid bevezető és mind a tíz lapszám látszik (hónap és csoport), a legfrissebb elöl. A lista a [data/newsletter-data.ts](../../data/newsletter-data.ts) fájlban van, új lapszám egy sorral felvehető.
- A hónapok és a PDF-ek párosítását a mentett oldal linkjeivel összevetettük. A csoportok nevét kilenc lapszámnál a borító is igazolja; az októberi borító kivágatán nem látszik csoportnév, ott a fájlnévből tudjuk, hogy a Virág csoporté.
- Amelyik lapszám nem nyitható meg, annak a sora nem link. A lista alatt egy mondat jelzi, hogy az óvodától lehet elkérni.
- A januári számnak nincs ismert PDF-címe, ezért az adatfájlban sincs neki kitalált útvonal.
- A főoldal két linkje (Friss hírek, dokumentumlista) továbbra is jó helyre mutat, nem kellett módosítani.
- Az oldal felkerült a sitemapre, a [README.md](../../README.md) pedig leírja az új lapszám felvételét és a PDF-ek bekapcsolását.
- A `npx tsc --noEmit` és az `npm run build` hiba nélkül lefutott. Az oldalt 390 és 1280 képpont szélességben is megnéztük.

### Egy lapszám bekapcsolása

1. Előbb az óvoda megerősíti, hogy a képekhez és a nevekhez van hozzájárulás.
2. A PDF a `public/wp-content/uploads/` mappába kerül, a fenti táblázatban szereplő útvonalon és néven.
3. A [data/newsletter-data.ts](../../data/newsletter-data.ts) fájlban a lapszám sorából törölni kell ezt: `, missing: true`. A januári számnál ehelyett a `pdf` útvonalat kell megadni.

### Nincs kész

- **A kilenc PDF letöltése:** egyik sincs meg. A letöltött mappában nincsenek benne, a Wayback Machine-ben 2026-12-24-én egyenként kerestük őket, de egyiknek sincs mentése, a régi honlap tanúsítványa pedig lejárt. Az óvodától kell elkérni őket. Addig egyetlen lapszám sem nyitható meg.
- **A januári szám:** a régi oldalon sem volt PDF-je. PDF-et vagy teljes méretű oldalképeket kell kérni.
- **Hozzájárulás:** a lapszámokban gyerekek felismerhető fényképei és munkatársak nevei vannak. Az áprilisi szám különösen érzékeny: autizmusról és a Pillangó csoportról szól, gyerekek fényképeivel. Hozzájárulás nélkül a PDF-eket akkor sem szabad kitenni, ha megérkeznek.
- **Borítóképek, kártyák és alternatív szöveg:** nem készültek el. Csak kis, vágott bélyegképek vannak, a rajzok jogai pedig nem ismertek. Kártyák helyett a közös dokumentumlistát használjuk, ezért az adatfájlban sincs borítókép.
- **Újabb lapszámok:** nem tudjuk, megjelent-e szám 2026 szeptembere óta.

## PDF-megjelenítő (2026-12-28)

- Az oldalon lista helyett egyetlen beágyazott megjelenítő van ([EmbedPDF](https://www.embedpdf.com/docs/viewer/react/quick-start)), felette a hónap választható ki. Elsőként a legfrissebb, PDF-fel rendelkező szám látszik.
- Kód: [components/newsletter-viewer/](../../components/newsletter-viewer/). A megjelenítő csak olvasásra való; magyar feliratai a `viewer-strings.ts` fájlban vannak.
- A 2026. januári szám a választóban látszik, de PDF nélkül nem választható.

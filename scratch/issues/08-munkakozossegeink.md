# 08. Munkaközösségeink

- **Útvonal:** `/munkakozossegeink/`
- **Kód:** [app/munkakozossegeink/page.tsx](../../app/munkakozossegeink/page.tsx)
- **Állapot:** Az oldal elkészült, a PDF-re és az óvoda válaszaira vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Munkaközösségeink _ Tulipán Óvoda.html`

## Kiinduló állapot

Az oldalon a `ComingSoon` szöveg látható. A régi oldalon egyetlen link van, más szöveg nincs:

- „Fejlesztést elősegítő Munkaközösség”: `wp-content/uploads/2023/12/Fejlesztest-elosegito-Munkakozosseg.pdf`

A PDF nincs meg a letöltött mappában.

## Teendők

- [ ] A PDF bekerül a `public/` mappába, a fenti néven.
- [x] Bejegyzés készül az [app/documents-data.ts](../../app/documents-data.ts) fájlban, az oldal pedig `DocumentList` elemet mutat.
- [ ] Ha az óvoda ad hozzá szöveget, a PDF fölé 2–3 mondatos bemutatás kerül: mivel foglalkozik a munkaközösség, és ki vezeti.

## Kérdések az óvodához

- [ ] A dokumentum 2023. decemberi. Érvényes még?
- [ ] Működik-e más munkaközösség is? A cím többes számú, de csak egy szerepel.
- [ ] A „Fejlesztést elősegítő Munkaközösség” (a régi oldal dokumentuma) és a „Segítő Munkaközösség” (a 2023-as gyermekvédelmi tájékoztató) ugyanaz? Ha igen, melyik a helyes név?
- [ ] Működik-e még a 2023-ban alakult Segítő Munkaközösség, ugyanezekkel a szakemberekkel?

## Kész, ha

- A PDF megnyílik, és a `ComingSoon` szöveg eltűnt.

## Lezáráskor

- [x] A `/munkakozossegeink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- A `ComingSoon` szöveg helyén rövid bemutatás van a Segítő Munkaközösségről: kik alkotják, és miben segítenek. Forrása az óvoda 2023-as gyermekvédelmi tájékoztatója. Nevek nem szerepelnek.
- Alatta külön részben látszik a „Fejlesztést elősegítő Munkaközösség” dokumentum címe, link nélkül, és az, hogy az óvodától kérhető. Az oldal nem állítja, hogy a két munkaközösség ugyanaz.
- A bejegyzés az [app/documents-data.ts](../../app/documents-data.ts) `workGroupDocuments` tömbje. Ha a PDF a `public/wp-content/uploads/2023/12/Fejlesztest-elosegito-Munkakozosseg.pdf` helyre került, a sorából csak ezt kell törölni: `, missing: true`.
- Az oldal felkerült a sitemapre.
- A `npx tsc --noEmit` és az `npm run build` hiba nélkül lefutott. Az oldalt 390 és 1280 képpont szélességben is megnéztük.

### Nincs kész

- **A PDF letöltése:** nincs meg a letöltött mappában, a Wayback Machine-ben 2026-12-24-én nem volt mentése, a régi honlap tanúsítványa pedig lejárt. Az óvodától kell elkérni.
- **A dokumentum dátuma:** a „2023. december” a régi feltöltési mappa nevéből (`2023/12`) következik, magát a dokumentumot nem láttuk.
- **A munkaközösség vezetője és részletes feladatai:** nincs róla forrásunk, az óvodának kell megírnia.
- **A fenti kérdések:** az óvoda válaszára várnak.

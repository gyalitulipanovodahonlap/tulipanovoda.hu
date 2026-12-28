# 05. Ebéd

- **Útvonal:** `/ebed/`
- **Kód:** [app/ebed/page.tsx](../../app/ebed/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Ebéd _ Tulipán Óvoda.html`

## Jelenlegi állapot

Az oldal és az öt link kész, de egyik fájl sincs a `public/` mappában, ezért minden link hibára fut. A letöltött mappa csak a linkeket tartalmazza, magukat a dokumentumokat nem.

## Szükséges fájlok

Pontosan ezen a néven, a `public/` mappába:

- [x] `wp-content/uploads/2026/01/2026.januar-1-tol-ervenyes-etkezesi-dijak.pdf`
- [x] `wp-content/uploads/2025/11/NYILATKOZAT2025-atutalasos-etkezes-befizeteshez.docx`
- [x] `wp-content/uploads/2025/11/NYILATKOZAT2025_ingyenes_ovodai_etkezeshez-osszeg-nelkuli.docx`
- [x] `wp-content/uploads/2024/09/spec-etk.pdf`
- [x] `wp-content/uploads/2024/09/tajekoztato.pdf`

A két DOCX a Wayback Machine-ben is megvan (lásd [PAGES-SOURCES.md](../../PAGES-SOURCES.md)), de az óvodától kapott friss példány a jobb.

## Eltérés a régi oldalon

A régi Ebéd oldal törzsében az „Étkezési díj” még a régebbi `wp-content/uploads/2025/11/Etkezesi-dij2025.pdf` fájlra mutat, a menüben viszont a 2026. január 1-től érvényesre. Az új oldal helyesen a 2026-osat használja, ezen nem kell változtatni.

## Teendők

- [x] Az öt fájl bekerül, és mind megnyílik vagy letöltődik.
- [ ] Az óvoda megerősíti, hogy a 2025-ös nyilatkozatok és a 2024-es tájékoztatók még érvényesek.
- [ ] Meg kell kérdezni, **változik-e a díj 2027. január 1-től**. Ha igen, a [data/documents-data.ts](../../data/documents-data.ts) `etkezesiDij` bejegyzése és a főoldali hír is frissül.
- [x] A dokumentumokban nincs kitöltött, személyes adatot tartalmazó példány.

## Kész, ha

- Mind az öt link működik az Ebéd oldalon, a menüben és a főoldalon.

## Lezáráskor

- [x] A `/ebed/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Mind az öt dokumentum a `public/wp-content/uploads/` mappában van, a régi néven és útvonalon. A Wayback Machine mentéseiből származnak, változtatás nélkül. Mind üres nyomtatvány vagy tájékoztató, kitöltött személyes adat nincs bennük.
- A mentések napja: étkezési díj 2026-03-04, ingyenes étkezési nyilatkozat 2026-03-04, átutalásos nyilatkozat 2026-03-05, speciális étrend 2024-09-25, ingyenes étkeztetési tájékoztató 2025-05-04.
- A dokumentumok fölött egy mondat mutatja a napi díjat (bruttó 880 Ft, 2026. január 1-től, a rendelet számával). A szövege a [data/documents-data.ts](../../data/documents-data.ts) `mealFeeNote` sora.
- A lefordított oldalon (`vite preview`) mind az öt cím 200-as választ, helyes fájltípust és az eredetivel bájtra azonos fájlt ad. Az Ebéd oldal, a menü és a főoldal ezekre a címekre mutat.
- A `npx tsc --noEmit` és az `npm run build` hiba nélkül lefutott. Az oldalt 390 és 1280 képpont szélességben is megnéztük.

### Nincs kész

- **Bankszámlaszám:** az átutalásos nyilatkozatban nyomtatott számlaszám szerepel, és a szülők erre fizetnek. Az óvodának számjegyenként ellenőriznie kell, hogy ma is ez az érvényes. Ezt élesítés előtt kell megtenni, mert mi nem tudtuk ellenőrizni.
- **Érvényesség:** az óvodának meg kell erősítenie, hogy mind az öt dokumentum a jelenleg használt változat. A mentések 2024 és 2026 márciusa közöttiek, azóta lehet újabb.
- **Díj 2027. január 1-től:** nem tudjuk, változik-e. Ha igen, a [data/documents-data.ts](../../data/documents-data.ts) `etkezesiDij` és `mealFeeNote` sora, valamint a főoldali hír is frissítendő.

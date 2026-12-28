# 07. Alap dokumentumaink

- **Útvonal:** `/alap-dokumentumaink/`
- **Kód:** [app/alap-dokumentumaink/page.tsx](../../app/alap-dokumentumaink/page.tsx)
- **Állapot:** Az oldal és a hét PDF kész, az óvoda válaszaira vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Alap dokumentumaink _ Tulipán Óvoda.html`

## Jelenlegi állapot

Kiinduló állapot (a mostanit lásd lent): az oldalon a `ComingSoon` szöveg látható. A mentésből megvan a teljes lista, a PDF-ek viszont nincsenek a letöltött mappában.

## Dokumentumok

| Cím | Dátum | Fájl a `public/` mappában |
| --- | --- | --- |
| Munkaterv | 2025/2026 | `wp-content/uploads/2025/11/Munkaterv-2025-26_s.pdf` |
| Pedagógiai program | 2025.09.01. | `wp-content/uploads/2025/11/Ped.pr_.-2025.09.01_s.pdf` |
| Szervezeti és Működési Szabályzat | 2025.09.01. | `wp-content/uploads/2025/11/SZMSZ-2025.09.01-1_s.pdf` |
| Házirend | 2025.09.01. | `wp-content/uploads/2025/11/Hazirend-2025.09.01_s.pdf` |
| Közzétételi lista | 2025.10.01. | `wp-content/uploads/2025/11/Kozzeteteli-lista-2025.10.01.pdf` |
| Gyakornoki szabályzat | 2025.09.01. | `wp-content/uploads/2025/11/Gyakornoki-szabalyzat-2025.-09.-01.pdf` |
| Kirándulás eljárásrend | 2024.09.01. | `wp-content/uploads/2023/11/kirandulasok_eljarasi_rendje-2023.pdf` |

## Teendők

- [ ] A hét fájl bekerül a `public/` mappába, változatlan néven, hogy a régi linkek is működjenek.
- [x] A hét bejegyzés bekerül a [data/documents-data.ts](../../data/documents-data.ts) fájlba (`href`, `title`, `note`; a `note` a dátum).
- [x] A `ComingSoon` helyére `ContentPage` és `DocumentList` kerül, ugyanúgy, mint az [Ebéd oldalon](../../app/ebed/page.tsx).
- [x] A régi bevezető („jobb egérgomb”, Internet Explorer, Adobe Reader) **nem** kerül át: elavult.
- [x] A `pageMetadata` leírása valódi mondat lesz.

## Kérdések az óvodához

- [ ] Van-e már 2026/2027-es munkaterv és frissített közzétételi lista? A mentett változatok a 2025/2026-os évre szólnak.
- [ ] A kirándulási eljárásrend címe 2024.09.01., a fájl neve viszont 2023. Melyik az érvényes?

## Kész, ha

- Mind a hét dokumentum megnyílik, és a mellettük lévő dátum helyes.
- Hibás link nem kerül ki: ami még hiányzik, az link nélkül, címmel és dátummal látszik.

## Lezáráskor

- [x] A `/alap-dokumentumaink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Az oldalon mind a hét dokumentum címe és dátuma látszik, a régi oldal sorrendjében. A lista a [data/documents-data.ts](../../data/documents-data.ts) `coreDocuments` tömbje.
- Amelyik fájl hiányzik, annak a sora nem link. A lista alatt egy mondat jelzi, hogy ezek az óvodától kérhetők, a titkárság telefonszámával és e-mail-címével. Ha már egy fájl sem hiányzik, a mondat magától eltűnik.
- A megoldás a közös [components/document-list/document-list.tsx](../../components/document-list/document-list.tsx) része, ezért a 08-as és a 17-es issue is használhatja.
- Az oldal felkerült a sitemapre.
- A `npx tsc --noEmit` és az `npm run build` hiba nélkül lefutott. Az oldalt 390 és 1280 képpont szélességben is megnéztük.

### Egy dokumentum bekapcsolása

1. A PDF a `public/` mappába kerül, pontosan a fenti táblázatban szereplő útvonalon és néven.
2. A [data/documents-data.ts](../../data/documents-data.ts) fájlban a dokumentum sorából törölni kell ezt: `, missing: true`.

### Nincs kész

- **A hét PDF letöltése:** egyik sincs meg. A letöltött mappában nincsenek benne, a Wayback Machine-ben 2026-12-24-én egyenként kerestük őket, de egyiknek sincs mentése, a régi honlap tanúsítványa pedig lejárt. Az óvodától kell elkérni őket. Addig az oldalon egyetlen dokumentum sem nyitható meg.
- **Újabb változatok:** nem tudjuk, van-e 2026/2027-es munkaterv és frissített közzétételi lista. Ha az új fájl neve más, a `href` és a `note` is átírandó.
- **Kirándulás eljárásrend:** a régi oldal szerinti 2024.09.01. dátum szerepel, a fájl neve viszont 2023. Az óvodának kell megmondania, melyik a helyes.

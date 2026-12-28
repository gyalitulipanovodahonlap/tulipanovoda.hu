# 02. Bemutatkozunk

- **Útvonal:** `/bemutatkozunk/`
- **Kód:** [app/bemutatkozunk/page.tsx](../../app/bemutatkozunk/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Bemutatkozunk _ Tulipán Óvoda.html`

## Jelenlegi állapot

Az oldalon a 2019-es archív mentésből írt rövid összefoglaló van. Most megvan az aktuális oldal, így az adatok frissíthetők.

## Eltérések és hiányok

| Téma | Az új oldalon | A mentésben |
| --- | --- | --- |
| Induló férőhely | nem szerepel | 175 (2006. szeptember 1.) |
| Bővítések | nem szerepel | 2008: 264 férőhely; 2008/2009: +1 csoport; 2009/2010: +2 csoport, összesen 10 |
| 2025-ös bővítés | nem szerepel | 2025. szeptember 1.: gyógypedagógiai csoport autista gyermekeknek, 8 fővel |
| Mai befogadóképesség | 10 csoport, 264 fő | 308 fő |
| Szakemberek | nem szerepel | óvodapedagógusok, dajkák, logopédus, fejlesztőpedagógus, pszichológus, gyógypedagógus |
| Helyiségek | tornaszoba, könyvtár, orvosi szoba, aula | ezeken kívül fejlesztőszobák, stúdió, konyha, irodák |
| Vezetőség | nem szerepel | öt név és beosztás |
| Rendezvények | link a főoldalra | 24 elemű lista |

A két évszám (2006 és 2025) a mentésben számozott lista kezdőértéke, ezért sima szövegmásoláskor elveszik.

## Teendők

- [x] Az „Az óvodánkról” rész frissül: 175 férőhelyes indulás, bővítések, 2025-ös gyógypedagógiai csoport, 308 fő.
- [x] Bekerülnek a szakemberek és a hiányzó helyiségek.
- [x] Bekerül az OM azonosító: 200771.
- [x] Bekerül a teljes rendezvénylista, vagy a főoldali lista bővül (01. issue).
- [x] Felkerül a főbejárat fotója webre tömörítve a `public/images/` mappába, „A Tulipán Óvoda főbejárata” alternatív szöveggel. Forrás: `/Users/viktor/Downloads/tulipanovi/Bemutatkozunk _ Tulipán Óvoda_files/fobejarat.png` (1534×933, 661 KB).
- [x] A szöveg megtartja a mostani rövid, közérthető stílust.

## Döntés kell

- [ ] **Kikerüljenek-e a nevek?** A 2019-es neveket szándékosan nem vettük át. A mostani mentésben ezek szerepelnek:
  - Igazgató: Tofalviné Szabó Anikó
  - Általános igazgatóhelyettes: Mirkó-Katona Ágnes
  - Intézmény igazgatóhelyettes: Csibi-Kuti Szilvia
  - Gazdasági ügyintéző, pedagógiai asszisztens: Pirisiné Kovács Erika
  - Óvodatitkár: Budainé Zöldi Tóth Mária
- [ ] Az óvoda megerősíti a 308 férőhelyet, a 11 csoportot, a 6–18 órás nyitvatartást és az évi 5 nevelés nélküli munkanapot.

## Kész, ha

- Az oldal adatai egyeznek a mentéssel vagy az óvoda javításával.
- A főoldal és ez az oldal nem mond ellent egymásnak.

## Lezáráskor

- [x] A `/bemutatkozunk/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Az oldal szövege a mentett, aktuális oldal adataival frissült: 175 férőhelyes indulás, bővítések, a 2025-ös gyógypedagógiai csoport, 308 férőhely, szakemberek, helyiségek, OM azonosító.
- A teljes, 24 elemű rendezvénylista ezen az oldalon szerepel; a főoldali lista nem változott.
- A főbejárat fotója felkerült: `public/images/fobejarat.jpg` (1200×730, kb. 175 KB). Nem látható rajta ember.
- Az oldal a `sitemap.ts` listáján már korábban is szerepelt.
- A `npx tsc --noEmit` és a `npm run build` hiba nélkül lefutott; az oldalt 390 és 1280 képpont szélességben is megnéztük.

### Nincs kész

- **A vezetőség nevei nem kerültek ki.** Ehhez az óvoda döntése kell.
- **Az óvoda még nem erősítette meg az adatokat:** 175, 264 és 308 férőhely, a 2025-ös csoport, a 6–18 órás nyitvatartás és az évi 5 nevelés nélküli munkanap.
- **A „11 csoport” nem szerepel az oldalon.** A mentés nem mondja ki, csak következtetés (tíz csoport és az új csoport).
- **A főoldal és ez az oldal között eltérés lehet:** a munka kezdetén a főoldal (`data/home-data.ts`) még 264 férőhelyet és 10 csoportot írt. Ennek javítása a 01. issue része.

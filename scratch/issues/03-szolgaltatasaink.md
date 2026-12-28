# 03. Szolgáltatásaink

- **Útvonal:** `/szolgaltatasaink/`
- **Kód:** [app/szolgaltatasaink/page.tsx](../../app/szolgaltatasaink/page.tsx)
- **Állapot:** Elkészült, a 2026/2027-es kínálatra és az óvoda megerősítésére vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Szolgáltatásaink _ Tulipán Óvoda.html`

## Jelenlegi állapot

Az oldal hét térítésmentes foglalkozást mutat. A régi oldalon a 2025/2026-os kínálat három **képként** szerepel, ezért a szövege nem kereshető és képernyőolvasóval sem olvasható. A térítéses szolgáltatások az új oldalról teljesen hiányoznak.

## A képek tartalma

**Térítéses szolgáltatásaink**

| Foglalkozás | Tartja |
| --- | --- |
| Kézilabda | Kamperné Tényi Zsuzsanna |
| Ovifoci | Pichler Rudolf (Gyáli BKSE) |
| „Így Tedd Rá!” | Némethné Pálfi Viktória |
| Szenzoros integrációs terápia | Orgován-Lukács Dominika |
| Úszás | Magyar Úszó Szövetség |

**Térítésmentes szolgáltatásaink – tehetséggondozó műhelyeink**

| Foglalkozás | Tartják |
| --- | --- |
| Bozsik Program | Csibi-Kuti Szilvia, Tofalviné Szabó Anikó, Zerényiné Obsitos Anikó, Komár Katalin |
| Néphagyományőrzés, néptánc | Szegediné Lábiscsák Ágnes, Korpos Tünde, Kunovicsné Földi Anna, Tóth Edina |
| Zeneovi | Csibi-Kuti Szilvia, Adamecz-Tóth Annamária, Orgován-Lukács Dominika, Blaskó Bernadett |
| Ügyes Kezek | Benkő Gáborné, Bánkutiné Árpás Zsuzsanna, Kovács Éva, Solymosi Lilla Csenge |

**Harmadik kép (cím nélkül)**

| Szakterület | Név |
| --- | --- |
| Fejlesztőpedagógus, gyógypedagógus | Balogh-Fehér Lili, Orgován-Lukács Dominika |
| Logopédus | Barta-Juhász Judit |
| Pszichológus | Schmidt Eszter |
| Katolikus hittan | Kiss Balázs |
| Református hittan | Csíder Krisztián |

A képek helye: `/Users/viktor/Downloads/tulipanovi/Szolgáltatásaink _ Tulipán Óvoda_files/` (`teriteses-szolgaltatasok.png`, `teritesmentes_szolg.png`, `tehetseggondozo-m.png`).

## Teendők

- [x] Új „Térítéses szolgáltatásaink” szakasz készül az öt foglalkozással, valódi szövegként.
- [x] A „nem kell külön fizetniük” mondat csak a térítésmentes szakaszra vonatkozik.
- [x] A Bozsik Program (ingyenes) és az Ovifoci (térítéses) jól elkülönül. Most „Bozsik ovifoci” néven egy kártyán szerepelnek.
- [x] Bekerül a pszichológus és a gyógypedagógus.
- [x] Az új adatok a [data/home-data.ts](../../data/home-data.ts) fájlba kerülnek. Az `ActivityCards` a főoldalon is megjelenik, ezért a térítéses lista külön tömb legyen.
- [x] Megjelenik, melyik nevelési évre érvényes a kínálat.
- [x] A régi clipart képek nem kerülnek át.

## Döntés kell

- [ ] A mentett kínálat 2025/2026-os. Az óvoda küldje el a 2026/2027-eset, vagy erősítse meg a régit.
- [ ] Kikerüljenek-e a foglalkozásvezetők nevei?
- [ ] Megadják-e a térítéses foglalkozások árát, időpontját vagy a jelentkezés módját? A mentésben ilyen adat nincs.

## Kész, ha

- A két csoport egyértelműen elkülönül, és minden adat szövegként olvasható.

## Lezáráskor

- [x] A `/szolgaltatasaink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- A három kép tartalmát összevetettük a fenti táblázatokkal, egyeznek.
- Az oldalon két külön szakasz van: „Térítésmentes szolgáltatásaink” és „Térítéses szolgáltatásaink”, mindkettő valódi szövegként.
- A térítéses lista külön tömb (`paidActivities`) a `data/home-data.ts` fájlban, ezért a főoldalon nem jelenik meg.
- A „Bozsik ovifoci” kártya új neve „Bozsik Program”. Az Ovifoci a térítéses szakaszban van, a Gyáli BKSE nevével.
- Bekerült a pszichológus, a gyógypedagógia (a fejlesztőpedagógiával közös kártyán, ahogy a képen is) és a néptánc. Ezek a főoldalon is látszanak.
- Az oldal kiírja, hogy ez a 2025/2026-os kínálat, és hogy az aktuális adatokról a csoportos óvodapedagógusok adnak felvilágosítást.
- A régi clipart képek és az „Így tedd rá!” logó nem kerültek át; egyszerű vonalas ikonok készültek.
- Az oldal a `sitemap.ts` listáján már korábban is szerepelt.
- A `npx tsc --noEmit` és a `npm run build` hiba nélkül lefutott; az oldalt és a főoldali szakaszt 390 és 1280 képpont szélességben is megnéztük.

### Nincs kész

- **A 2026/2027-es kínálat hiányzik.** A mentés csak a 2025/2026-osat tartalmazza; az újat az óvodától kell kérni. Utána az évszámot az `app/szolgaltatasaink/page.tsx`, a listákat a `data/home-data.ts` fájlban kell átírni.
- **A foglalkozásvezetők nevei nem kerültek ki.** Ehhez az óvoda döntése kell. Csak a két szervezet neve szerepel: Gyáli BKSE, Magyar Úszó Szövetség.
- **Nincs ár, időpont és jelentkezési mód a térítéses foglalkozásoknál.** A mentésben nincs ilyen adat.
- **Megerősítésre vár, hogy a harmadik képen szereplő szolgáltatások térítésmentesek.** A képnek nincs címe. A fejlesztőpedagógia, a logopédia és a hittan az új oldalon már eddig is így szerepelt; a pszichológust és a gyógypedagógiát melléjük tettük.

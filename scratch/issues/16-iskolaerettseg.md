# 16. Iskolaérettség

- **Útvonal:** `/iskolaerettseg/`
- **Kód:** [app/iskolaerettseg/page.tsx](../../app/iskolaerettseg/page.tsx)
- **Állapot:** A szöveg elkészült; az óvoda átnézésére vár, a rajzok és a játékoldalak nyitottak
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Iskolaérettség _ Tulipán Óvoda.html`

## Jelenlegi állapot

Az oldalon a `ComingSoon` szöveg látható. A mentésben a teljes szöveg megvan, ezért ez az oldal készíthető el a leggyorsabban.

## Javasolt szerkezet

Cím a régi oldalon: „Mi is iskolába készülünk – Az iskolaérettség kritériumai”. A régi számozás hiányos (csak a 2–5. pont kap számot), ezért számok nélküli címsorokat használjunk:

1. **Testi fejlettség** (`h2`)
2. **Jól működő érzékszervek** (`h2`): látás, hallás, szűrővizsgálatok
   - Gestalt látás (`h3`)
   - Alak-háttér megkülönböztetés (`h3`)
   - Szín-, forma- és alakállandóság (`h3`)
   - Auditív figyelem (`h3`)
   - Analizálás-szintetizálás (`h3`)
3. **Finommozgások és nagymozgások** (`h2`)
4. **Téri tájékozódás és dominancia** (`h2`)
5. **Beszéd** (`h2`)
6. **Feladattudat, kudarctűrés** (`h2`)
7. **Játékötletek** (`h2`) és a záró jókívánság

## Teendők

- [x] A szöveg átkerül `ArticlePage` elembe, a fenti címsorokkal.
- [x] A csupa nagybetűs mondat („EZÉRT NAGYON FONTOSAK FOLYAMATOS ÉS RENDSZERES SZŰRŐVIZSGÁLATOK”) normál írásmódú, kiemelt mondat lesz, javított nyelvtannal.
- [x] A „Téri tájékozódás” végén álló, folytatás nélküli „Játék:” szó kimarad.
- [x] A hosszú bekezdések rövidülnek, a hiányzó vesszők bekerülnek, a szakmai tartalom nem változik.
- [ ] A két játékoldal (`www.kolyokoldal.lapunk.hu`, `www.jatsszunk-egyutt.hu`) csak akkor kerül be, ha még él és gyerekeknek megfelelő. Egyébként friss ajánlást kérünk az óvodától.
- [x] A `pageMetadata` leírása valódi mondat lesz.

## Képek

Négy rajz van a `/Users/viktor/Downloads/tulipanovi/Iskolaérettség _ Tulipán Óvoda_files/` mappában:

| Fájl | Mit ábrázol? | Méret |
| --- | --- | --- |
| `iskolaba_1.png` | gyerekek földgömbbel és festékkel | 887×877 |
| `iskolaba_2.png` | iskolások betűkockákon | 535×368 |
| `iskolaba_3.png` | gyerekek repülő könyvön | 397×264 |
| `iskolaba_4.png` | gyerekek ceruzaautóban | 327×254 |

- [ ] Az eredetük nem ismert, stock grafikának tűnnek. Csak igazolt felhasználási joggal kerülhetnek ki, az oldal nélkülük is teljes.

## Kész, ha

- A teljes tartalom olvasható, logikus címsorokkal, és az óvoda átolvasta a rövidített szöveget.

## Lezáráskor

- [x] A `/iskolaerettseg/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Elkészült

- A „hamarosan” szöveg helyén a teljes, rövidített és nyelvtanilag javított tájékoztató áll, a javasolt címsorokkal (a „Játékötletek” kivételével) és a záró jókívánsággal.
- A szűrővizsgálatokról szóló mondat normál írásmódú, kiemelt mondat lett. A magában álló „Játék:” szó kimaradt.
- Az oldal leírása (`pageMetadata`) valódi mondat, az útvonal felkerült az oldaltérképre, az ellenőrzőlista és a forráslista frissült.
- A `npx tsc --noEmit` és az `npm run build` hiba nélkül lefutott. Az oldalt helyben, 390 és 1280 képpont szélességben is megnéztük, rendben van.

### Nem készült el

- **Rajzok:** a négy rajz nem került ki, mert a felhasználási joguk nem ismert.
- **Játékoldalak:** a két link nem került be, mert senki nem ellenőrizte, hogy élnek-e még, és gyerekeknek megfelelőek-e. Más tartalom nem volt hozzá, ezért a „Játékötletek” címsor is kimaradt. Friss ajánlást az óvodától kell kérni.
- **Óvodai átnézés:** a rövidített szöveget az óvodának még át kell olvasnia és jóvá kell hagynia. Addig az issue nem zárható le.

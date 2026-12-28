# 13. Állásajánlataink

- **Útvonal:** `/allasajanlataink/`
- **Kód:** [app/allasajanlataink/page.tsx](../../app/allasajanlataink/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Állásajánlataink _ Tulipán Óvoda.html`

## Jelenlegi állapot

Az oldalon a `ComingSoon` szöveg látható: „A betölthető állások listája hamarosan felkerül erre az oldalra.” A mentés szerint a **régi oldal is üres**: csak a cím szerepel rajta, állás nem. Nincs tehát átvehető tartalom, viszont a mostani szöveg olyat ígér, ami talán nem is készül.

## Teendők

- [ ] Az óvoda megerősíti, van-e most betölthető állás.
- [x] Ha **nincs**, a `ComingSoon` helyére állandó szöveg kerül. Javaslat: „Jelenleg nincs meghirdetett állásunk. Ha szívesen dolgozna nálunk, érdeklődjön a titkárságon.” A telefonszám és az e-mail a [data/home-data.ts](../../data/home-data.ts) `contact` adataiból jön.
- [x] Ha **van**, minden álláshoz megjelenik: munkakör, munkaidő, feltételek, jelentkezési határidő, a jelentkezés módja és a kapcsolattartó.
- [x] Az állások egyszerű listából jönnek (például `data/jobs-data.ts`, a `news-data.ts` mintájára). Üres listánál automatikusan a „nincs meghirdetett állás” szöveg látszik.
- [ ] Ha önéletrajzot kérnek e-mailben, az adatvédelmi oldal (18. issue) kitér a jelentkezők adataira.

## Kész, ha

- Az oldal állás nélkül is teljes, és nem ígér későbbi tartalmat.

## Lezáráskor

- [x] A `/allasajanlataink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Az oldal azt írja, hogy jelenleg nincs meghirdetett állás a honlapon, és az érdeklődőket a titkársághoz irányítja. A telefonszám és az e-mail-cím a `data/home-data.ts` fájlból jön. Későbbi tartalmat nem ígér.
- Az állások listája a `data/jobs-data.ts` fájlban van, most üres. A fájl elején leírás segít új állást felvenni.
- Ha van állás a listában, megjelenik a munkakör, a munkaidő, a feltételek, a határidő, a jelentkezés módja és a kapcsolattartó. Ezt egy ideiglenes próbabejegyzéssel ellenőriztük, majd a bejegyzést töröltük.
- Az útvonal felkerült az oldaltérképre; a README, az ellenőrzőlista és a forráslista frissült.
- A típusellenőrzés és a build hibátlan. Az oldalt üres listával és egy próbaállással is megnéztük 390 és 1280 px szélességben.

### Nincs kész

- **Az óvoda megerősítése:** a mentett régi oldal üres volt, de ettől még lehet betölthető állás. Az óvodának kell megerősítenie, hogy most nincs.
- **Önéletrajz e-mailben:** az oldal nem kér önéletrajzot, mert az adatvédelmi oldal még nem tér ki a jelentkezők adataira. Előbb a [18. issue](18-adatvedelmi-iranyelvek.md) „Állásjelentkezés” pontját kell lezárni.
- **Lejárt állások:** a határidő után az állás nem tűnik el magától, a `data/jobs-data.ts` fájlból kell törölni.

# 12. Támogatóink

- **Útvonal:** `/tamogatoink/`
- **Kód:** [app/tamogatoink/page.tsx](../../app/tamogatoink/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** a régi `/tamogatoink` oldal 2017. július 6-i Wayback Machine-mentése (a letöltött mappában nincs mentés)

## Jelenlegi állapot

Az oldalon rövid, nevek nélküli köszönet és a „Hogyan segíthet Ön is?” rész látható. A régi oldal szövege a 2017-es archív mentésből megvan, a képei nem.

## Tartalom beszerzése

- [ ] (részben: a szöveg megvan, a képek és a videó nem) El kell menteni a régi `/tamogatoink/` oldalt a képekkel és dokumentumokkal együtt.
- [ ] Ami hiányzik vagy elavult, azt az óvodától kell megkérdezni:
  - Kik a jelenlegi támogatók, és mi a pontos nevük?
  - Hozzájárulnak-e a nevük és a logójuk megjelenítéséhez?
  - Van-e weboldaluk, amelyre linkelhetünk?

## Teendők

- [ ] (részben: a `ComingSoon` lekerült, az óvoda jóváhagyása hiányzik) A `ComingSoon` helyére a jóváhagyott tartalom kerül.
- [ ] A támogatók listája egységes méretű logókkal vagy egyszerű névsorral jelenik meg.
- [x] Bekerül az 1%-os felajánlás: Alapítvány A Tulipán Utcai Óvodáért, adószám 18720222-1-13. Ez a főoldalon már szerepel, egy közös adatból jöjjön, hogy ne térhessen el.
- [x] A magánszemély támogató neve csak a beleegyezésével jelenik meg.
- [x] A `pageMetadata` leírása valódi mondat lesz.

## Kész, ha

- Az oldalon az óvoda által jóváhagyott, valós tartalom van.

## Lezáráskor

- [x] A `/tamogatoink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Az oldal nevek nélkül köszöni meg a korábbi segítséget, és felsorolja, miket kapott az óvoda: játékokat, gyümölcsöt az őszi Tulipán napra, mesekönyveket, akváriumokat, madáretetőt, fából készült bútort és irattartókat, mozgásfejlesztő eszközöket.
- A „Hogyan segíthet Ön is?” rész az 1%-os felajánlás adatait és a titkárság elérhetőségét tartalmazza.
- Az alapítvány neve és adószáma egy helyen, a `data/home-data.ts` fájl `foundation` adatában van. Innen veszi a főoldal, a hír (`data/news-data.ts`) és ez az oldal is. A főoldali rész és a hír szövege nem változott.
- Az útvonal felkerült az oldaltérképre, az ellenőrzőlista és a forráslista frissült.
- A típusellenőrzés és a build hibátlan. Az oldalt és a főoldal 1%-os részét 390 és 1280 px szélességben megnéztük.

### Nincs kész

- **Támogató cégek neve:** a régi oldal legalább kilencéves, a cégek hozzájárulását és mostani kapcsolatát nem ismerjük, ezért nem írtuk ki őket. Az óvodának kell megerősítenie:
  - [ ] DOHÁNY Kft. (játékok)
  - [ ] TESCO-GLOBAL Áruházak Zrt. (gyümölcs az őszi Tulipán napra)
  - [ ] Ágymester Manufaktúra (fejlesztő tornaeszközök)
- **Magánszemélyek neve:** a régi oldal szülőket és gyerekeket is megnevez. A neveket sem az oldalra, sem ide nem másoltuk át; csak az érintettek (gyereknél a szülő) hozzájárulásával kerülhetnek ki.
- **Jelenlegi támogatók, logók, linkek:** nincs róluk adatunk, az óvodától kell megkérdezni. Lista ezért még nincs.
- **Régi képek és videó:** nem voltak elérhetők, nem töltöttük le őket.
- **Az óvoda jóváhagyása:** meg kell erősíteni a szöveget, az alapítvány nevét és adószámát, és azt, hogy más felajánlással a titkárságot lehet keresni.

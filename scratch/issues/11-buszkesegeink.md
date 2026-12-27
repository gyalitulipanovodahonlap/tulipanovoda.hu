# 11. Büszkeségeink

- **Útvonal:** `/buszkesegeink/`
- **Kód:** [app/buszkesegeink/page.tsx](../../app/buszkesegeink/page.tsx)
- **Állapot:** Elkészült a 2010–2015-ös eredményekkel, újabbakra és az óvoda megerősítésére vár
- **Forrás:** a régi `/bueszkesegeink` oldal 2017. július 6-i Wayback Machine-mentése (a letöltött mappában nincs mentés)

## Jelenlegi állapot

Az oldalon a 2010 és 2015 közötti eredmények láthatók, évenként, nevek nélkül. A forrás a régi oldal archív mentése, amely sok gyereket teljes névvel sorol fel.

## Tartalom beszerzése

- [ ] El kell menteni a régi oldalt a képekkel és dokumentumokkal együtt. (A szöveg megvan, a képek és a PDF-ek nem.)
- [ ] Ami hiányzik vagy elavult, azt az óvodától kell megkérdezni:
  - Milyen eredményekre büszkék (díj, verseny, pályázat, elismerés)?
  - Melyik évben, melyik csoport vagy kolléga érte el?
  - Van-e hozzá fénykép vagy oklevél?

## Teendők

- [ ] A `ComingSoon` helyére a jóváhagyott tartalom kerül. (A tartalom kint van, a jóváhagyás hiányzik.)
- [x] Az eredmények év szerint csökkenő sorrendben, rövid tételekben jelennek meg.
- [x] Gyerek teljes neve vagy arcképe csak szülői hozzájárulással kerülhet ki.
- [x] Nem ismétli a Megszerzett címeink oldalt (04. issue), hanem hivatkozik rá.
- [x] A `pageMetadata` leírása valódi mondat lesz.

## Kész, ha

- Az oldalon az óvoda által jóváhagyott, valós tartalom van.

## Lezáráskor

- [x] A `/buszkesegeink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- **Eredmények év szerint, a legújabbtól:** 2015, 2014, 2012, 2011 és 2010. Az oldal elején szerepel, hogy ezek 2010 és 2015 közötti eredmények.
- **Nevek nélkül:** csak csapat, csoport vagy összesített darabszám látható. A gyerekek nevét sehová nem másoltuk át.
- **Címek:** az oldal a Megszerzett címeinkre hivatkozik, nem ismétli meg őket.
- **Ellenőrzés:** a `npx tsc --noEmit` és a `npm run build` hibátlan; az oldal 390 és 1280 képpont szélesen is rendben van.

### Nincs kész

- **Újabb eredmények:** 2015 utánról nincs szöveges forrásunk, az óvodától kell kérni. A `years` lista elejére kell felvenni őket.
- **2016:** a régi oldalon csak oklevélképek voltak, szöveg nélkül, ezért kimaradt.
- **2013 és 2009:** 2013-nál nem volt kitöltött adat. 2009-nél egyetlen gyerek egyéni teljesítménytúrája szerepelt, ezért kimaradt.
- **Oklevelek, rajzok és a mese PDF-je:** nem töltöttük le őket. Az okleveleken gyereknevek lehetnek, a rajzokhoz és a meséhez engedély kell.
- **Nevek:** ha az óvoda neveket is szeretne, ahhoz a szülők írásos hozzájárulása kell.
- **Jóváhagyás:** az óvodának meg kell erősítenie a listát, és azt, hogy ilyen régi eredmények is kint lehetnek-e.

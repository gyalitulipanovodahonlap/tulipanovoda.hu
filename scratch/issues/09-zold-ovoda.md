# 09. Zöld óvoda

- **Útvonal:** `/zold-ovoda/`
- **Kód:** [app/zold-ovoda/page.tsx](../../app/zold-ovoda/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** a régi `/zoeld-ovoda` oldal 2017. július 6-i archív mentése; mellette a mentett Bemutatkozunk és a galéria. A letöltött mappában magáról az oldalról nincs mentés.

## Jelenlegi állapot

Az oldalon három rövid szakasz van: a zöld címek jelvénnyel, a komposztáló és a veteményeskert vállalása, valamint az év zöld programjai. A `/zold-ovoda/` címről nincs archív mentés, de a régi `/zoeld-ovoda` címről van, 2017-ből.

## Tartalom beszerzése

- [ ] (részben: a 2017-es szöveg megvan, a képek és a PDF-ek nincsenek) El kell menteni a régi `/zold-ovoda/` oldalt a képekkel és dokumentumokkal együtt.
- [ ] Ha a régi oldal üres vagy elavult, az óvodától kell rövid szöveget kérni:
  - Mióta Zöld Óvoda, és mikor lett Örökös Zöld Óvoda?
  - Mit csinálnak a gyerekek a mindennapokban (kert, madáretetés, szelektív gyűjtés)?
  - Milyen zöld programok vannak az évben?

## Amit már tudunk

Ezek segítenek a vázlatban, de a szöveget az óvodának jóvá kell hagynia:

- Az Örökös Zöld Óvoda és a Madárbarát Óvoda cím szerepel a [data/home-data.ts](../../data/home-data.ts) fájlban, jelvényképpel együtt.
- A mentett Bemutatkozunk a kapcsolódó programok közt sorolja fel: Takarítási Világnap, Állatok Világnapja, Víz Világnapja, Föld Napja, Madarak és fák napja, Környezetvédelmi Világnap.
- A mentett galériában van Föld hete, Víz Világnapja, Madarak és fák napja és Környezetvédelmi világnap (06. issue).

## Teendők

- [x] A `ComingSoon` helyére 2–4 rövid szakasz kerül `ArticlePage` elemben, `h2` címekkel.
- [ ] (részben: a jelvény megjelenik, galérialink nincs, mert a galéria még nem él) Megjelenik az Örökös Zöld Óvoda jelvény, és link vezet a galériára, ha az már él.

## Kész, ha

- Az óvoda által jóváhagyott szöveg van az oldalon. Kitalált évszám vagy program nem kerülhet bele.

## Lezáráskor

- [x] A `/zold-ovoda/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Megjelenik az Örökös Zöld Óvoda és a Madárbarát Óvoda cím a jelvényével. Mindkettő a `data/home-data.ts` listájából jön: ha onnan kikerül, erről az oldalról is eltűnik.
- A komposztálóról és a veteményeskertről csak annyit írunk, hogy az óvoda korábban vállalta a létrehozásukat, és a pedagógusok előadásokat tartottak róluk.
- Hat visszatérő zöld program szerepel a Bemutatkozunk oldal listájából, és a 2026-os Föld hete projekt a galéria alapján.
- Az útvonal felkerült az oldaltérképre, az ellenőrzőlista és a forráslista frissült.
- A típusellenőrzés és a build hibátlan, az oldalt 390 és 1280 px szélességben megnéztük.

### Nincs kész

- **Az óvoda jóváhagyása:** a szöveget még nem látta az óvoda, a forrás egy része 2017-es.
- **Örökös Zöld Óvoda cím:** nem tudjuk, melyik évben kapta meg az óvoda. A régi főoldal 2026. március 4-i archív képén csak „Zöld Óvoda” jelvény látszik, „Örökös” nem, a 2025. októberi Tulipán Hírmondó viszont „Örökös Zöld Óvodát” ír, ezért a cím valószínűleg helyes (04. issue).
- **Komposztáló és veteményeskert:** nem tudjuk, elkészültek-e, és megvannak-e ma is. Ha igen, a szöveget jelen időre kell átírni; ha nem, a szakasz törölhető.
- **Mai tevékenységek:** nincs forrásunk arról, mit csinálnak a gyerekek a mindennapokban (kert, madáretetés, szelektív gyűjtés).
- **Régi dokumentumok:** nincs meg a `Gondolkodj_Egeszsegesen.pdf`, a `komposztalas.pdf`, az `ovodakert.pdf` és a `gyali_ujsag.pdf`, ezért nem linkeljük őket. Ha kellenek, az óvodától kell elkérni.
- **Galérialink:** akkor kerülhet be, ha a galéria már él (06. issue).
- **Kihagytuk a forrásból:** a 2015-ös és 2016-os „év állatai és növényei” listát, mert elavult, és az Adobe Reader letöltési útmutatóját.

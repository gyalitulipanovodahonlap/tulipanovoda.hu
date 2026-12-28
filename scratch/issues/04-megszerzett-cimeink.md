# 04. Megszerzett címeink

- **Útvonal:** `/megszerzett-cimeink/`
- **Kód:** [app/megszerzett-cimeink/page.tsx](../../app/megszerzett-cimeink/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** az oldalról nincs mentés; a régi főoldal 2026. március 4-i archív mentésének címképe négy címet igazol

## Jelenlegi állapot

Az oldal kész: hat jelvény és alatta ugyanaz a hat név listában. A képek a redesign tervből származnak, a régi oldallal még nem vetettük össze őket.

A mostani címek: Örökös Zöld Óvoda, Madárbarát Óvoda, Gondolkodj Egészségesen! Program, Állatbarát Óvoda, Boldog Óvoda, Biztonságos Óvoda.

## Teendők

- [ ] El kell menteni a régi `/megszerzett-cimeink/` oldalt, vagy az óvodától kell listát kérni.
- [ ] Összevetés: van-e hiányzó, lejárt vagy hibásan írt cím?
- [ ] Ha rendelkezésre áll, minden címhez bekerül az elnyerés éve és egy mondat arról, mit jelent.
- [x] Ha nincs plusz szöveg, a jelvények és a lista ne ismételjék ugyanazt: a képernyőolvasó most kétszer olvassa fel a neveket.

Az adatok a [data/home-data.ts](../../data/home-data.ts) `awards` listájában vannak, ezt a főoldal is használja.

## Kész, ha

- Az óvoda jóváhagyta a listát, és a főoldal is a javított adatokat mutatja.

## Lezáráskor

- [x] A `/megszerzett-cimeink/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- **Egy lista:** az oldalon hat jelvény van, mindegyik alatt a látható nevével. A képernyőolvasó minden nevet egyszer olvas fel. A főoldal kinézete és képleírásai nem változtak.
- **Összevetés a régi főoldal címképével** (2026. március 4-i archív mentés). Mind a hat cím a tulajdonos terve szerint az oldalon maradt.

| Cím | A régi címképen | Teendő |
| --- | --- | --- |
| Madárbarát Óvoda | igen (Magyar Madártani és Természetvédelmi Egyesület) | – |
| Biztonságos Óvoda | igen (KTI) | – |
| Gondolkodj Egészségesen! Program | igen | – |
| Örökös Zöld Óvoda | csak „Zöld Óvoda” | a 2025. októberi Tulipán Hírmondó (Virág csoport) „Örökös Zöld Óvodát” ír, tehát valószínűleg helyes; az óvoda végleg megerősítheti |
| Állatbarát Óvoda | nem, csak a redesign tervben | az óvoda erősítse meg |
| Boldog Óvoda | nem, csak a redesign tervben | az óvoda erősítse meg |

- **Ellenőrzés:** a `npx tsc --noEmit` és a `npm run build` hibátlan; az oldal és a főoldali szakasz 390 és 1280 képpont szélesen is rendben van.

### Nincs kész

- **A régi `/megszerzett-cimeink/` oldal mentése:** nem tölthető le. Az archívumban nincs mentése, a régi honlap tanúsítványa lejárt. Az óvodától kell listát kérni.
- **Három cím megerősítése** (lásd a táblázatot), valamint az, hogy van-e lejárt vagy hiányzó cím: ezt csak az óvoda tudja megmondani. Ha egy cím nem érvényes, az `awards` lista egy sorát kell törölni vagy javítani, és a főoldal is frissül.
- **Az elnyerés éve és a címek rövid magyarázata:** nincs rá forrásunk, ezért nem írtunk ilyet.

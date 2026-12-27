# 10. Írásaink, rólunk írták

- **Útvonal:** `/irasaink-rolunk-irtak/`
- **Kód:** [app/irasaink-rolunk-irtak/page.tsx](../../app/irasaink-rolunk-irtak/page.tsx)
- **Állapot:** Összefoglalók kint vannak, a teljes szövegek engedélyre várnak
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Írásaink, rólunk írták _ Tulipán Óvoda.html` (csak a linkek) és négy aloldal 2017. áprilisi archív mentése

## Jelenlegi állapot

Az oldalon rövid bevezető és négy, saját szavainkkal írt összefoglaló van. Teljes cikket nem tettünk ki, és aloldalak sincsenek. A letöltött mappa mentésében csak az öt link volt meg, de négy aloldal régi változatát megtaláltuk a Wayback Machine-ben:

| Cím | Régi útvonal | Archív mentés | Teljes szöveg |
| --- | --- | --- | --- |
| Újságcikkek az oviról | `/ujsagcikkek-az-ovirol/` | [2017. április 21.](https://web.archive.org/web/20170421014918/http://tulipanovoda.hu/irasaink-rolunk-irtak/13-ujsagcikkek-az-ovirol) | csak 12 beszkennelt kép, nem töltöttük le |
| Szakmai írásaink – óvodapedagógusok | `/szakmai-irasaink-ovodapedagogusok/` | [2017. április 21.](https://web.archive.org/web/20170421025059/http://tulipanovoda.hu/irasaink-rolunk-irtak/12-szakmai-irasaink-ovodapedagogusok) | [mentve](../forrasok/irasok/12-szakmai-irasaink-ovodapedagogusok.md), nem publikus |
| „Kicsi vagyok én, majd meg növök én…” | `/kicsi-vagyok-en-majd-meg-novok-en/` | [2017. április 20.](https://web.archive.org/web/20170420102734/http://tulipanovoda.hu/irasaink-rolunk-irtak/11-kicsi-vagyok-en-majd-meg-noevoek-en) | [mentve](../forrasok/irasok/11-kicsi-vagyok-en-majd-meg-noevoek-en.md), nem publikus |
| Egy gyerek üzenete | `/egy-gyerek-uzenete/` | [2017. április 21.](https://web.archive.org/web/20170421104544/http://tulipanovoda.hu/irasaink-rolunk-irtak/10-egy-gyerek-uezenete) | [mentve](../forrasok/irasok/10-egy-gyerek-uezenete.md), nem publikus |
| Az anyanyelv elsajátítás kisgyermekkorban | `/az-anyanyelv-elsajatitas-kisgyermekkorban/` | nincs | nincs meg |

## Milyen engedély kell, és mi a teendő utána?

| Írás | Engedély | Ha megvan |
| --- | --- | --- |
| Szakmai írásaink – óvodapedagógusok | A szerző (az írást aláíró óvodapedagógus) hozzájárulása a szöveghez és a neve közléséhez. | A szövegből javított cikk készül a régi útvonalon. |
| „Kicsi vagyok én, majd meg növök én…” | A szerző hozzájárulása, valamint a három idézett szülőé. A szövegben egy gyerek beceneve is szerepel. | Ha a szülők nem járulnak hozzá, az idézetek kimaradnak. A gyerek nevét mindenképp töröljük, hacsak a szülő írásban nem engedi. |
| Egy gyerek üzenete | A szerző ismeretlen. Meg kell találni a szerzőt vagy a kiadót, és tőle kell engedélyt kérni. | A szöveg a szerző és a forrás megnevezésével kerül ki. Ha nem derül ki a szerző, marad az összefoglaló. |
| Újságcikkek az oviról | A lap kiadójának engedélye a képekhez, a fotókon szereplőké is. | Engedéllyel a képek kikerülhetnek. Engedély nélkül elég a cím, a lap és a dátum; ezeket az óvodának kell megadnia. |
| Az anyanyelv elsajátítás kisgyermekkorban | Előbb a szöveg kell az óvodától, utána a szerző engedélye. | Összefoglaló vagy teljes cikk készül belőle. |

Egy engedélyezett cikknél: új `app/<régi útvonal>/page.tsx` készül `ArticlePage` elemmel, az összefoglaló alá link kerül, az útvonal pedig bekerül az `app/sitemap.ts` fájlba és az ellenőrzőlistába.

## Teendők

- [ ] (részben: három szöveg megvan, a képek és az anyanyelvi cikk nem) El kell menteni mind az öt aloldalt a hozzájuk tartozó képekkel és PDF-ekkel.
- [ ] Mindegyiknél tisztázni kell a szerzőt és a közlés jogát. Újságcikket teljes szöveggel csak engedéllyel tegyünk ki, egyébként cím, lap, dátum és link elég.
- [ ] Az öt aloldal ugyanazon az útvonalon készül el, mint a régi honlapon, `ArticlePage` elemmel.
- [x] A gyűjtőoldalon a `ComingSoon` helyére összefoglalók kerültek. Link csak a már kész cikkhez kerülhet; most nincs ilyen.
- [ ] Az elkészült aloldalak bekerülnek az ellenőrzőlistába és az oldaltérképbe is.
- [ ] A cikkekben szereplő gyerekek neve és fotója csak hozzájárulással maradhat.

## Döntés kell

- [ ] Mind az öt írás kell-e, vagy van köztük elavult?

## Kész, ha

- A gyűjtőoldal minden linkje kész oldalra vezet.

## Lezáráskor

- [x] A `/irasaink-rolunk-irtak/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Az oldalon bevezető, négy összefoglaló és a titkárság elérhetősége van. Szerző, szülő és gyerek neve nem szerepel rajta.
- Három teljes szöveg a `scratch/forrasok/irasok/` mappába került, forrással és dátummal. Ez a mappa nem része a honlapnak.
- Az útvonal felkerült az oldaltérképre, az ellenőrzőlista és a forráslista frissült.
- A típusellenőrzés és a build hibátlan, az oldalt 390 és 1280 px szélességben megnéztük.

### Nincs kész

- **Teljes cikkek és az öt aloldal:** engedély nélkül nem tesszük ki őket, lásd a fenti táblázatot.
- **Az anyanyelv elsajátítás kisgyermekkorban:** nincs archív mentése, ezért az oldalon sem szerepel. A szöveget az óvodától kell kérni.
- **Újságcikkek:** a képeket nem töltöttük le és nem néztük meg. A 2006–2010 közötti időszak a képek nevéből derül ki, egy képnek nincs dátuma. A lapok nevét és a cikkek címét nem ismerjük.
- **Az óvoda jóváhagyása:** az összefoglalókat át kell néznie, és el kell döntenie, mely írások kellenek még. A titkárságnak tudnia kell, hogy az oldal hozzá irányítja azt, akit egy teljes szöveg érdekel.

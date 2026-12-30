# 06. Eseményeink képekben

- **Útvonal:** `/galeria/`
- **Kód:** [app/galeria/page.tsx](../../app/galeria/page.tsx)
- **Állapot:** Lista és képnézegető kész, a fényképekre és a szülői hozzájárulásra vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Galéria _ Tulipán Óvoda.html`

## Jelenlegi állapot

Az oldal a főoldal `PhotoGrid` elemét mutatja három színes képhellyel. A mentésben 31 esemény és összesen 1301 különböző kép szerepel, eseményenként lapozható galériában.

## Mi van meg?

- 472 képnek van helyi bélyegképe (többnyire 400×284 képpont).
- Teljes méretben a mappában gyakorlatilag nincsenek meg a képek. A HTML tartalmazza az eredeti címeket (`/wp-content/uploads/…/<név>.webp`).
- Az események a legfrissebbtől haladnak visszafelé, a forrásnak ezt a sorrendjét meg kell tartani.

| # | Esemény | Különböző kép | Helyi bélyegkép |
| --- | --- | --- | --- |
| 1 | Környezetvédelmi világnap: 2026 június | 60 | 59 |
| 2 | Nemzeti Összetartozás Napja: 2026 június | 21 | 21 |
| 3 | Biztonságos Óvoda hete: 2026 május | 60 | 60 |
| 4 | Kihívás Napja: 2026 május | 80 | 80 |
| 5 | Hangszersimogató-Kodály Zoltán Alapfokú Művészeti Iskola: 2026 május | 10 | 10 |
| 6 | Kézilabda fesztivál: 2026 május | 11 | 11 |
| 7 | Tulipán Nap-Családi Nap: 2026 május | 75 | 75 |
| 8 | Madarak és fák napja: 2026 május | 82 | 82 |
| 9 | Utazó Planetárium az óvodánkban: 2026 április | 50 | 50 |
| 10 | Föld hete projektünk: 2026 április | 30 | 24 |
| 11 | Tavasz köszöntése kiszézéssel, villőzéssel: 2026 április | 16 | 0 |
| 12 | Az Autizmus Világnapja: 2026 április | 40 | 0 |
| 13 | Húsvétra való készülődés-tojásfestés, locsolkodás: 2026 április | 80 | 0 |
| 14 | "Kipp-kopp a fűben-bábszínházi előadás: 2026 március | 51 | 0 |
| 15 | "Na Szia Mentő" program a Csillag csoportban: 2026 március | 5 | 0 |
| 16 | Nemzeti Ünnepnapunk, Március 15-e kokárda kiállítással egybekötve: 2026 március | 49 | 0 |
| 17 | Így ünnepeltük a Víz Világnapját: 2026 március | 76 | 0 |
| 18 | Víz Világnapja kiállítás óvodánkban: 2026 március | 78 | 0 |
| 19 | Legók varázslatos világa a Halacska csoportban: 2026. február | 14 | 0 |
| 20 | Legók varázslatos világa a Virág csoportban: 2026. február | 18 | 0 |
| 21 | Legók varázslatos világa Delfin csoportban: 2026 február | 36 | 0 |
| 22 | Tulipános farsangunk II. felvonás: 2026 február | 81 | 0 |
| 23 | Tulipános farsangunk I. felvonás: 2026 február | 77 | 0 |
| 24 | Az én mackóm kiállítás: 2026 február | 6 | 0 |
| 25 | Egészség hónap az oviban 2026. január | 79 | 0 |
| 26 | A magyar kultúra napja 2026. 01. 22 | 23 | 0 |
| 27 | Játék a hóban 2026. 01. 21 | 17 | 0 |
| 28 | Bozsik 2026. 01. 19 | 13 | 0 |
| 29 | Karácsony 2025. 12. 16 | 31 | 0 |
| 30 | Kertbarátok Köre - karácsonyi műsor 2025. 12. 15 | 5 | 0 |
| 31 | 2025. Advent 3. gyertyagyújtás | 27 | 0 |

Hiba a forrásban: a Környezetvédelmi világnap galériájában 20 kép kétszer szerepel. A duplikátumokat ki kell hagyni.

## Először tisztázandó: a gyerekek képmása

- [ ] Az óvoda írásban megerősíti, hogy a feltöltendő képekhez megvan a szülői hozzájárulás az új honlapra is.
- [ ] Van eljárás arra, hogy kérésre egy kép gyorsan lekerüljön.
- [ ] Az adatvédelmi oldal (18. issue) kitér a fényképekre.

Amíg ez nincs meg, a képek nem kerülhetnek ki. A felület addig is elkészíthető képhelyekkel.

## Teendők

- [ ] Az óvodával kiválasztani, mely események és képek kerüljenek át. Javaslat: eseményenként 6–12 jó kép, nem mind a 1301.
- [ ] A kiválasztott képeket teljes méretben beszerezni az óvodától vagy a régi tárhelyről.
- [x] Saját adatfájl készül (például `data/gallery-data.ts`): esemény címe, dátuma, képek és alternatív szövegek.
- [x] Az oldal eseményenként csoportosít, címsorral és dátummal. Egységes dátumforma kell, a forrásban vegyes („2026 június”, „2026. január”, „2025. 12. 16”).
- [x] Rácsban bélyegkép látszik, kattintásra nagy kép nyílik. A nagyító billentyűzettel kezelhető, Esc bezárja.
- [x] A képek lustán töltődnek, és van megadott méretük, hogy ne ugorjon az oldal.
- [ ] A képek a saját tárhelyről jönnek, nem a régi honlapról: az adatvédelmi oldal is ezt ígéri.
- [ ] Az alternatív szövegben nem szerepel gyerek neve.
- [ ] A főoldali `photos` képhelyek is innen kapnak képet (01. issue).

## Kész, ha

- Legalább a kiválasztott események valódi, engedélyezett képekkel láthatók, és nincs képhely az oldalon.

## Lezáráskor

- [x] A `/galeria/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Mind a 31 esemény látható szöveges listában, hónapok szerint, a forrás sorrendjében. A „hamarosan” szöveg és a színes képhelyek lekerültek. Az oldal megírja, hogy a fényképek még nincsenek fent.
- Az események a `data/gallery-data.ts` fájlban vannak, egységes dátummal és javított címekkel. A fájl eleje leírja, hogyan lehet képet felvenni vagy levenni.
- Elkészült a bélyegképrács és a nagyító (`app/galeria/event-photos.tsx`): gombokkal és nyílbillentyűkkel lapozható, Esc vagy a Bezárás gomb zárja be, utána a fókusz visszakerül a képre. Csak annál az eseménynél jelenik meg, amelyhez van kép.
- A rácsot és a nagyítót háromszor felvett próbaképpel (főbejárat) ellenőriztük 390 és 1280 px szélességben, majd a próbabejegyzést töröltük.
- Az útvonal felkerült az oldaltérképre, az ellenőrzőlista, a forráslista és a README frissült. A típusellenőrzés és a build hibátlan.

### Nincs kész

- **Fényképek:** egy sincs fent. A képeken gyerekek vannak, és nincs írásos megerősítés arról, hogy a szülői hozzájárulás az új honlapra is érvényes. A 472 helyi bélyegképet ezért nem másoltuk át.
- **Teljes méretű képek:** nincsenek a letöltött mappában. Az óvodától vagy a régi tárhelyről kell beszerezni őket.
- **Képválogatás:** az óvodának kell eldöntenie, mely események képei kerüljenek fel (javaslat: eseményenként 6–12). A Környezetvédelmi világnap 20 duplikált képét ki kell hagyni.
- **Eljárás a képek levételére:** a technikai lépések le vannak írva az adatfájlban, de az óvodának ki kell jelölnie, ki fogadja a kéréseket.
- **Adatvédelmi oldal:** a fényképekről szóló részt a 18. issue-ban kell rendezni.
- **Főoldali képek:** a főoldal külön listából dolgozik, ebben az issue-ban nem módosítottuk. Engedélyezett képek után bővíthető.
- **Megerősítendő címek és dátumok:** a „Bozsik” esemény pontos nevét nem ismerjük. A 3. adventi gyertyagyújtásnál a forrás csak a 2025-ös évet adja meg; a sorrend és az ünnep alapján decemberhez soroltuk.

## Frissítés (2026-12-30): képek a Drive-ból, közzététel nélkül

- Elkészült a `npm run gallery:sync` parancs (`scripts/gallery/`): a Drive „Publikálható” mappájából R2-re teszi a képeket, és frissíti a `gallery.json` fájlt. Használat és beállítás: README, „Galéria”.
- Az oldal eseményenként lapozható képsort mutat, a panel itt szélesebb. A dátumok és a „nincsenek fent” mondat lekerültek.
- Az események is a Drive-ból jönnek, a mappák nevével. A beépített lista (`data/gallery-data.ts`) megszűnt; a régi események a fenti táblázatban vannak.
- Csak tesztadatokkal ellenőriztük. **Nincs kész:** a Google- és R2-fiók beállítása, a képek címe a `lib/gallery-url.ts` fájlban, az írásos megerősítés a hozzájárulásokról, az adatvédelmi oldal kiegészítése.

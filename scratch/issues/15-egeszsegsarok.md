# 15. Egészségsarok

- **Útvonal:** `/egeszsegsarok/`
- **Kód:** [app/egeszsegsarok/page.tsx](../../app/egeszsegsarok/page.tsx)
- **Állapot:** Saját szöveg elkészült, az óvoda és szakember megerősítésére vár
- **Forrás:** `/Users/viktor/Downloads/tulipanovi/Egészségsarok _ Tulipán Óvoda.html`

## Jelenlegi állapot

*(A megvalósítás előtti állapot.)* Az oldalon a `ComingSoon` szöveg látható. A mentésben a teljes szöveg megvan, de **nem másolható át változtatás nélkül**: egy része más honlapok cikke, és elavult egészségügyi információt is tartalmaz.

## A mentés tíz része

| # | Rész | Eredet | Javaslat |
| --- | --- | --- | --- |
| 1 | Bevezető az egészségmegőrzésről | saját (Tofalviné Szabó Anikó, Balogh-Fehér Lili) | átvehető, rövidítve és tagolva |
| 2 | A levegőzés fontossága | nincs megadva | átvehető, ha saját szöveg |
| 3 | Láz és lázcsillapítás | WEBBeteg | rövid ajánló és link |
| 4 | Kötelező és ajánlott védőoltások | WEBBeteg, Dr. Szimuly Bernadett | csak link hivatalos oldalra |
| 5 | Az influenzáról | HáziPatika | rövid ajánló és link |
| 6 | A hurutos megbetegedésekről | nincs megadva | eredet tisztázandó |
| 7 | A fejtetvességről | az Országos Epidemiológiai Központ módszertani levele alapján | friss hivatalos tájékoztató alapján |
| 8 | A bárányhimlő | HáziPatika | rövid ajánló és link |
| 9 | A középfülgyulladás | WEBBeteg, Dr. Balogh Andrea | rövid ajánló és link |
| 10 | Az energiaital veszélyeiről | nincs megadva | rövidítve, ellenőrzés után |

## Ismert tartalmi hibák

Ezeket védőnővel vagy gyermekorvossal kell ellenőriztetni:

- [ ] **Védőoltások:** a szöveg a bárányhimlő elleni oltást önkéntesnek írja, de tudomásunk szerint 2019 óta kötelező. Az egész oltási rend régi (a legfrissebb említett dátum 2014).
- [ ] **Lázcsillapítás:** 2011-es ajánlásra épül, gyógyszereket is javasol. A szalicilátokra megadott 10 éves korhatárt külön ellenőrizni kell.
- [ ] **Fejtetvesség:** régi készítményneveket említ.
- [ ] **Energiaital:** 14 éves korhatárt ír, a hatályos szabályt ellenőrizni kell. A szöveg végére egy odatévedt gyermekvédelmi tanulmányrészlet került, ezt ki kell hagyni (lásd 14. issue).
- [ ] **Bevezető:** a „Lázas, hányós, hasmenéses gyermek” rész szerint betegség után orvosi igazolás kell. Az óvoda erősítse meg, hogy egyezik a mostani házirenddel.

## Teendők

- [ ] A más honlapokról származó cikkek teljes szövege engedély nélkül nem kerül ki. Helyettük egy-két saját mondat és link a forrásra. A linkeket ellenőrizni kell, a régiek `http` címek.
- [x] A bevezető gépelési hibái javítva: „önért ékelés”, „sokfél e”, „A z udvari”, „szénsava”.
- [x] Az ismétlődő bekezdés (mosdói válaszfalak, önállóság) csak egyszer szerepel.
- [x] Az oldal tetejére kerül a Városi Egészségügyi Központ linkje (`https://www.eukozpontgyal.hu/`) és az 1830-as telefonszám. A számot az óvoda erősítse meg.
- [ ] A témák lenyitható blokkok (`<details>`) vagy tartalomjegyzékkel ellátott `h2` szakaszok, mert a szöveg hosszú.
- [x] Rövid megjegyzés: az oldal tájékoztató jellegű, nem helyettesíti az orvosi tanácsot.
- [ ] Megjelenik az utolsó szakmai ellenőrzés dátuma.

## Ütemezés

Az 1. rész és az elérhetőségek önállóan is kitehetők. A többi rész egyenként következhet, ahogy elkészül az ellenőrzésük.

## Kész, ha

- Minden kint lévő egészségügyi állítást szakember hagyott jóvá, és nincs engedély nélkül átvett cikk.

## Lezáráskor

- [x] A `/egeszsegsarok/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Kikerült az óvoda saját bevezetője (1. rész), rövidítve, alcímekkel: célok, étkezés, tisztálkodás, öltözködés, levegőzés, pihenés, mozgás, balesetmegelőzés, teendő betegség esetén, együttműködés a családokkal.
- A levegőzésről szóló 2. részből egy rövid, általános bekezdés került ki, saját megfogalmazásban.
- Az oldal elején szerepel, hogy tájékoztató jellegű, és beteg gyermekkel orvoshoz kell fordulni.
- **Városi Egészségügyi Központ:** a régi `https://www.eukozpontgyal.hu/` cím működik, de a `https://vekgyal.hu/` címre irányít át, ezért az újat linkeljük.
- **1830:** a központ hivatalos oldala szerint ezen a számon a felnőtt- és gyermekorvosi ügyelet érhető el, sürgős esetben a 112 hívható. Forrás: https://vekgyal.hu/ugyelet/ (2026-12-24).
- Az útvonal felkerült az oldaltérképre, az ellenőrzőlista és a forráslista frissült.
- A típusellenőrzés és a build hibátlan, az oldalt 390 és 1280 px szélességben megnéztük.

### Nincs kész

- **3. rész, láz és lázcsillapítás:** nem került ki. A WEBBeteg cikke, 2011-es ajánlásra épül, és gyógyszereket is javasol.
- **4. rész, védőoltások:** nem került ki. A WEBBeteg cikke, az oltási rend elavult.
- **5. rész, influenza:** nem került ki. A HáziPatika cikke, kezelési és oltási állításokkal.
- **6. rész, hurutos megbetegedések:** nem került ki. Az eredete ismeretlen, és kezelési tanácsokat ad.
- **7. rész, fejtetvesség:** nem került ki. Külső módszertani levélre épül, és régi készítményneveket említ. Friss hivatalos tájékoztató kell hozzá.
- **8. rész, bárányhimlő:** nem került ki. A HáziPatika cikke, szakmailag nincs ellenőrizve.
- **9. rész, középfülgyulladás:** nem került ki. A WEBBeteg cikke, szakmailag nincs ellenőrizve.
- **10. rész, energiaital:** nem került ki. Az eredete ismeretlen, a korhatárt ellenőrizni kell, és a végére egy oda nem illő gyermekvédelmi szöveg került.
- **Ajánlók és linkek a 3–10. részhez:** nem készültek el. Előbb védőnőnek vagy gyermekorvosnak kell kiválasztania, melyik forrás ajánlható.
- **Orvosi igazolás betegség után:** a forrás szerint csak igazolással jöhet vissza a gyerek. Kihagytuk, mert a szülők eszerint járnának el; az óvodának a mostani házirend alapján kell megerősítenie.
- **Az óvoda jóváhagyása:** a bevezető dátum nélküli. Meg kell erősíteni, hogy a leírt gyakorlat (napi háromszori étkezés, napi zöldség és gyümölcs, havi balesetvédelmi beszélgetés, krémezés, családlátogatás) ma is igaz.
- **Szakmai ellenőrzés dátuma:** nincs az oldalon, mert szakember még nem nézte át.
- **Lenyitható blokkok vagy tartalomjegyzék:** nem készült, a rövidített szöveghez elég az alcím.
- **Kihagytuk a forrásból:** a munkatársak nevét, az egészség idézett meghatározását, és azt az állítást, hogy mindkét óvónő az udvaron tartózkodik.

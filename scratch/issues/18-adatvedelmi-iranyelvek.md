# 18. Adatvédelmi irányelvek

- **Útvonal:** `/adatvedelmi-iranyelvek/`
- **Kód:** [app/adatvedelmi-iranyelvek/page.tsx](../../app/adatvedelmi-iranyelvek/page.tsx)
- **Állapot:** Tervezet, műszakilag ellenőrizve; az óvoda válaszaira és írásos jóváhagyására vár
- **Forrás:** nincs mentés a letöltött mappában; a régi menüben sem szerepel ilyen oldal

## Jelenlegi állapot

Az oldal szövege elkészült, de tervezet. Az [app/sitemap.ts](../../app/sitemap.ts) listájáról a jóváhagyásig lekerült, de a láblécből elérhető: ha a honlapot jóváhagyás előtt teszik közzé, a tervezet is látható lesz.

## Az óvoda ellenőrzi

- [ ] Az adatkezelő neve, címe, telefonszáma, e-mail-címe és OM azonosítója (200771) helyes.
- [ ] Kell-e adatvédelmi tisztviselőt megnevezni? Ha van, bekerül a neve vagy beosztása és az elérhetősége.
- [ ] Az e-mailek és telefonos megkeresések kezelése: milyen célból, milyen jogalapon, meddig őrzik.
- [ ] A jogok és a panasz lehetősége (NAIH) teljes és pontos.

## Más oldalak miatt bővítendő

- [ ] **Fényképek (06. és 17. issue):** milyen hozzájárulás alapján jelennek meg gyerekek, és hogyan kérhető egy kép törlése.
- [ ] **Dolgozók nevei (02. és 03. issue):** ha kikerülnek, milyen alapon.
- [ ] **Állásjelentkezés (13. issue):** ha e-mailben önéletrajzot fogadnak, meddig őrzik.

## Műszaki ellenőrzés közzététel előtt

- [ ] A „nem használ sütiket, látogatottságmérést vagy beágyazott külső tartalmat” állítás igaz a közzétett oldalon: a böngésző fejlesztői eszközeiben nincs süti és nincs külső kérés. (A helyben futtatott kész oldalon igaz, lásd lent; a közzétett oldalon meg kell ismételni.)
- [ ] A Cloudflare-fiókban nincs bekapcsolva olyan mérés vagy védelem, amely sütit vagy szkriptet ad az oldalhoz.
- [x] A Cloudflare adatvédelmi linkje működik.

## Kész, ha

- Az óvoda írásban jóváhagyta a szöveget.
- A „TERVEZET” megjegyzés kikerült a kódból, és az oldalon szerepel a hatálybalépés dátuma.
- A README „Közzététel előtt” pontja frissült.

## Lezáráskor

- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Az óvodának küldendő kérdések

> Tisztelt Óvoda!
>
> Az új honlap adatvédelmi oldalának szövege elkészült, de csak tervezet. Kérjük, nézzék át, és válaszoljanak ezekre a kérdésekre:
>
> 1. Helyesek ezek az adatok? Gyáli Tulipán Óvoda, 2360 Gyál, Tulipán utca 23., telefon: 29/341-544, e-mail: tulipan.titkarsag@tulipanovoda.hu, OM azonosító: 200771.
> 2. Az óvoda felel a honlapon lévő adatokért, vagy más, például a fenntartó?
> 3. Van az óvodának adatvédelmi tisztviselője? Ha igen, mi a neve vagy beosztása, és hogyan lehet elérni?
> 4. Van az óvodának saját adatkezelési tájékoztatója? Ha igen, kérjük, küldjék el.
> 5. Ha valaki e-mailt ír vagy telefonál, mire használják az adatait, mi ennek a jogalapja, és meddig őrzik meg?
> 6. Szeretnének gyerekekről készült fényképet kitenni a honlapra vagy a Tulipán Hírmondóba? Ha igen, van hozzá írásos szülői hozzájárulás, amely a honlapra is szól?
> 7. Ha valaki kéri egy fénykép vagy adat törlését, ki intézi, és jó erre a titkárság telefonszáma és e-mail-címe?
> 8. Szeretnék kiírni a dolgozók nevét? Ha igen, kiét, és mi ennek a jogalapja? Most nincs név a honlapon.
> 9. Fogadnak önéletrajzot e-mailben? Ha igen, meddig őrzik meg, és mikor törlik? Most nem kérünk önéletrajzot a honlapon.
> 10. Milyen dátumtól legyen érvényes az adatvédelmi szöveg?
>
> Ha a szöveg megfelelő, kérjük, írásban is hagyják jóvá. Ha van adatvédelmi tisztviselőjük vagy jogászuk, kérjük, előbb ő is nézze át.
>
> Köszönjük!

A kérdésekhez az oldal szövegét is mellékelni kell.

## Megvalósítás állapota (2026-12-24)

### Kész

- **Szöveg:** egy új mondat került be: aki magáról vagy gyermekéről talál fényképet vagy adatot, és szeretné, hogy levegyék, az irodához fordulhat. Ez csak elérhetőség, nem leírt eljárás. A szöveg többi része nem változott.
- **Oldaltérkép:** az oldal a jóváhagyásig lekerült róla, megjegyzéssel. A lábléc linkje és a kódban a „TERVEZET” megjegyzés megmaradt.
- **Sütik és külső kérések:** a kész buildet helyben futtattuk, és külön, üres profilú Chrome-mal néztük meg mind a 18 oldalt és a 404-es oldalt, 1280 és 390 képpont szélesen, végiggörgetve, a gombokra kattintva. Az 534 kérés mind a saját címre ment. Süti, `Set-Cookie` fejléc, helyi tárolóba mentett adat, beágyazott tartalom és űrlap egy oldalon sem volt. A betűk és a képek helyiek.
- **Linkek:** a Cloudflare adatvédelmi tájékoztatója és a naih.hu is 200-as választ adott.
- **Ellenőrzés:** `npx tsc --noEmit` és `npm run build` hibátlan; az oldal telefonon és asztali nézetben rendben van.

### Nincs kész

- **Jóváhagyás:** csak az óvoda adhatja meg, ezért a szöveg tervezet maradt, és a „TERVEZET” megjegyzés sem kerülhet ki.
- **Az óvodától kell:** az adatkezelő adatainak megerősítése, adatvédelmi tisztviselő, az e-mailek és hívások jogalapja és megőrzési ideje, a hatálybalépés dátuma. Ezeket nem találtuk ki, az oldalon sem szerepelnek.
- **Jogok és NAIH:** a rész teljességét az óvodának vagy jogászának kell ellenőriznie.
- **Fényképek, nevek, önéletrajzok:** most egyik sincs a honlapon, ezért nincs róluk szabály a szövegben. Ha bármelyik kikerül, előbb az oldalt kell bővíteni.
- **Cloudflare-fiók:** a beállításait innen nem lehet ellenőrizni. Közzététel után az éles oldalon meg kell ismételni a süti- és kérésellenőrzést.

# 01. Főoldal

- **Útvonal:** `/`
- **Kód:** [app/page.tsx](../../app/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** nincs mentés a letöltött mappában; az adatok a Bemutatkozunk mentésével vethetők össze

## Jelenlegi állapot

Az oldal kész, de elavult vagy ellenőrizetlen adatok, hiányzó dokumentumok és képhelyek vannak rajta.

## Teendők

### Számok

A [data/home-data.ts](../../data/home-data.ts) `facts` listája a 2019-es mentésből származik. A mostani Bemutatkozunk mentés ettől eltér:

| Adat | Az új oldalon | A mostani mentésben |
| --- | --- | --- |
| Csoportok | 10 | 10 csoport, majd 2025. szeptember 1-jétől egy újabb (gyógypedagógiai) csoport, tehát 11 |
| Férőhely | 264 | 308 |
| Nyitás éve | 2006 | 2006. szeptember 1. (egyezik) |
| Nyitvatartás | 6–18 | 6–18 (egyezik) |

- [ ] Az óvoda megerősíti a 11 csoportot és a 308 férőhelyet.
- [x] A `facts` és a Bemutatkozunk oldal (02. issue) ugyanazt a számot mutatja.

### Friss hírek ([data/news-data.ts](../../data/news-data.ts))

- [x] Az „Áramszünet december 2-án” hír lejárt (ma 2026-12-24): törölni kell, vagy friss hírre cserélni.
- [ ] Az „Új étkezési díjak” hír 2026. január 1-jére szól. Meg kell kérdezni, változik-e a díj 2027. január 1-től.
- [ ] A 2025. márciusi 1%-os felhívás és a két dátum nélküli közlemény aktualitását az óvoda megerősíti.

### Hiányzó dokumentumok

A fájlokat pontosan ezen a néven a `public/` mappába kell tenni:

- [x] `wp-content/uploads/2024/10/korzethatar.pdf` (az archívumból pótolva): **a régi honlapon is hibás a link.** A mentett „404 Nem Található” oldal éppen ennek a PDF-nek a címéről készült, ezért az óvodától kell kérni. A menü és a szülői linkek is erre mutatnak.
- [ ] `wp-content/uploads/2025/03/CamScanner-2025.-03.-10.-11.23.pdf` (1%-os felhívás): **az archívumban talált változat nem ez**, lásd lent. A link lekerült.
- [x] `wp-content/uploads/2026/11/CamScanner-18.11.2026-13.331_1.jpg` (már nem kell, a hír és a bejegyzés törölve; áramszünet; ha a hír törlődik, a fájl és a `documents.aramszunet` bejegyzés sem kell)

Az étkezési dokumentumok az Ebéd oldal (05. issue) feladatai.

### Képek és programok

- [ ] A `photos` három képhelye (udvar, ünnep, tornaszoba) valódi képet kap. Gyerekekről készült kép csak hozzájárulással kerülhet ki, lásd a 06. issue-t.
- [x] A `seasons` lista 11 programot mutat, a mentett Bemutatkozunk 24-et. El kell dönteni, melyek kerüljenek be (például Víz Világnapja, Föld Napja, Madarak és fák napja, Biztonságos Óvoda hete).

### Elérhetőségek

- [ ] A `contact.emails` címkéi „Óvodavezető” és „Óvodavezető-helyettes”, a mentett oldal viszont igazgatót és igazgatóhelyettest ír. Az óvoda döntse el a helyes megnevezést.

## Kész, ha

- A főoldalon nincs lejárt hír, színes képhely vagy hibás link.
- A számokat az óvoda jóváhagyta.

## Lezáráskor

- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- **Számok:** 308 férőhely és „10+1” csoport (tíz óvodai és egy gyógypedagógiai). Ez megegyezik a Bemutatkozunk oldallal.
- **Hírek:** a lejárt áramszünetes hír és a `documents.aramszunet` bejegyzés törölve. Az étkezési díj híre kimondja, hogy a díjak 2026. január 1-től érvényesek.
- **Körzethatárok:** a `korzethatar.pdf` a Wayback Machine 2025-05-04-i mentéséből pótolva. Elolvastuk: a Tulipán Óvoda beiratkozási körzetének utcalistája.
- **1%-os felhívás:** a hír a szöveggel és az adószámmal megmaradt, a PDF linkje és a `documents.egySzazalek` bejegyzés lekerült. Az archívumban talált változat (2025-05-04) nem 1%-os felhívás, hanem a Monori Tankerületi Központ lejárt, 2025-ös iskolai beiratkozási hirdetménye. A régi főoldal 2026. márciusi mentésében az „ado1szazalek.jpg” kép is erre a PDF-re mutat, tehát a hiba már a régi honlapon megvolt.
- **Programok:** a `seasons` listába bekerültek a Bemutatkozunk évszakhoz köthető rendezvényei (ősz 5, tél 4, tavasz 8, nyár eleje 4).
- **Képek:** nincs több színes képhely. A főbejárat fotója látszik, a szakasz címe „Óvodánk képekben”. Új kép: egy új sor a `photos` listában; az „Összes kép” gomb a második képtől magától megjelenik.
- **Galéria oldal:** ugyanezt a képet mutatja, fölötte a „hamarosan” szöveggel. A többi a 06. issue feladata.
- **Elérhetőségek:** a cím, a telefonszám és a négy e-mail cím egyezik a régi főoldal 2026. márciusi mentésével.
- **Ellenőrzés:** a főoldal, a menü és a lábléc minden belső linkje 200-as választ ad helyben. A `npx tsc --noEmit` és a `npm run build` hiba nélkül lefutott; az oldalt 390 és 1280 képpont szélességben is megnéztük.

### Nincs kész

- **Az óvoda még nem erősítette meg a számokat** (308 férőhely, tíz és egy csoport).
- **Körzethatárok:** a PDF 2025-ös mentésből való, az óvodának meg kell erősítenie, hogy ma is érvényes.
- **Valódi 1%-os felhívás:** nincs meg, az óvodától kell kérni. Lehet, hogy a fájlt azóta kicserélték a régi címen. Az adószám és a felhívás aktualitását is meg kell erősíteni.
- **Étkezési díj:** nem tudjuk, változik-e 2027. január 1-től. Ha igen, a hír és az `etkezesiDij` bejegyzés is frissítendő.
- **Két dátum nélküli közlemény** (e-mail címek, ovizsaru): az óvoda döntse el, maradjanak-e. Friss hír nincs az oldalon, ezt is az óvodától kell kérni.
- **Képek az udvarról, ünnepről, tornaszobáról:** nincs felhasználható kép. Gyerekekről csak szülői hozzájárulással kerülhet ki fotó.
- **„Óvodavezető” vagy „igazgató”?** Nyitott kérdés: a régi főoldal 2026. márciusi mentése óvodavezetőt, a mentett Bemutatkozunk oldal igazgatót ír. A címkék nem változtak.
- **Évszakhoz nem köthető programok** (nyílt napok, kirándulások, szülői értekezlet, bemutató a tanítóknak) nincsenek az évszakok között. Az első kettőt a szakasz bevezetője említi, a teljes lista a Bemutatkozunk oldalon van.

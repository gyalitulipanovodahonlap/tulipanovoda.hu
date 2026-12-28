# 14. Gyermekvédelem

- **Útvonal:** `/gyermekvedelem/`
- **Kód:** [app/gyermekvedelem/page.tsx](../../app/gyermekvedelem/page.tsx)
- **Állapot:** Elkészült, az óvoda megerősítésére vár
- **Forrás:** az óvoda kétoldalas, 2023-as tájékoztatója („Gyermekvédelem a Tulipán Óvodában”), a régi oldal 2025. május 4-i archív mentéséből. A letöltött mappában nincs mentés.

## Jelenlegi állapot

Az oldalon rövid, szülőknek szóló szöveg van az óvoda 2023-as tájékoztatója alapján. A régi oldalon ez az egy PDF volt: `wp-content/uploads/2023/12/Gyermekvedelem-a-Tulipan-Ovodaban-2023.pdf`.

## Tartalom beszerzése

- [x] El kell menteni a régi `/gyermekvedelem/` oldalt a dokumentumokkal együtt.
- [ ] Az óvodától kell kérni:
  - Ki a gyermekvédelmi felelős, mikor és hogyan érhető el?
  - Mely helyi intézmények segítenek (család- és gyermekjóléti szolgálat, védőnő, gyámhatóság), milyen elérhetőséggel?
  - Milyen támogatást kérhetnek a családok, és hol?

## Amit az Egészségsarok mentésében találtunk

Az energiaitalokról szóló cikk végén tévedésből egy „2. Fejezet” kezdetű szakdolgozatszerű szöveg áll a veszélyeztetettség fogalmáról. Lehet, hogy ide szánták. **Ne vegyük át:** nem szülőknek szól, és a forrása sincs rendesen megadva. A gyermekvédelmi törvény meghatározására elég hivatkozni.

## Teendők

- [ ] (részben: a jelzés utáni lépések hiányoznak) A `ComingSoon` helyére rövid, szülőknek szóló szöveg kerül: kihez fordulhatnak, miben segítünk, mi történik a jelzés után.
- [ ] (részben: az óvoda száma `tel:` link, a külső szolgálatoké hiányzik) A telefonszámok `tel:` linkek, és az óvoda mindegyiket ellenőrizte.
- [ ] A sürgős segítség elérhetősége az oldal tetején, jól láthatóan szerepel.

## Kész, ha

- Az óvoda szakmailag jóváhagyta a szöveget és az elérhetőségeket.

## Lezáráskor

- [x] A `/gyermekvedelem/` útvonal felkerül az [app/sitemap.ts](../../app/sitemap.ts) listájára.
- [x] Az [OLDALAK-ELLENORZOLISTA.md](../../OLDALAK-ELLENORZOLISTA.md) megfelelő sorai frissülnek.
- [x] A felhasznált forrás bekerül a [PAGES-SOURCES.md](../../PAGES-SOURCES.md) fájlba.
- [x] `npx tsc --noEmit` és `npm run build` hiba nélkül lefut; az oldal telefonon és asztali nézetben is rendben van.

## Megvalósítás állapota (2026-12-24)

### Kész

- Az oldal leírja a célokat, a segítség módját, a szakembereket, az együttműködő szolgálatokat, a bizalmas kezelést és a jelzést az illetékes szervnek.
- A szülők a titkárságon keresztül érhetik el az óvodát; a telefonszám és az e-mail-cím a `data/home-data.ts` fájlból jön.
- Az útvonal felkerült az oldaltérképre, az ellenőrzőlista és a forráslista frissült.
- A típusellenőrzés és a build hibátlan, az oldalt 390 és 1280 px szélességben megnéztük.

### Nincs kész

- **Az óvoda jóváhagyása:** a forrás 2023-as. Meg kell erősíteni, hogy a szakemberek, az együttműködő szolgálatok és a titkársági elérhetőség ma is helyesek.
- **Gyermekvédelmi felelős:** a neve és a fogadóideje nincs az oldalon. A nevet óvatosságból hagytuk ki; az óvoda dönt róla.
- **A PDF közzététele:** nem tettük fel és nem linkeljük, mert munkatárs neve szerepel benne. Az óvoda dönt róla.
- **Külső szolgálatok elérhetősége:** nincs ellenőrzött telefonszámunk (gyermekjóléti szolgálat, családsegítő, védőnő, gyermekorvosok, gyámhatóság).
- **Sürgős segítség az oldal tetején:** ellenőrzött számok nélkül nem tettük ki.
- **Támogatások:** a forrás nem írja le, milyen támogatást és hol kérhetnek a családok.
- **A jelzés utáni lépések:** a forrás csak annyit ír, hogy az óvoda jelez a megfelelő szervnek.
- **Kihagytuk a forrásból:** a futballedzőtől vett idézetet és az ismeretlen jogállású rajzot.

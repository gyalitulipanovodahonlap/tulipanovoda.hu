# Oldalak és dokumentumok – ellenőrzőlista

Állapot: 2026-12-24. Az oldalak címe megegyezik a régi honlapéval.

## Kész oldalak

- [x] Főoldal `/` (az óvodának még meg kell erősítenie a számokat és a híreket; friss hír és több saját kép kell)
- [x] Bemutatkozunk `/bemutatkozunk/` (a mentett aktuális oldal alapján frissítve; az óvodának még meg kell erősítenie az adatokat, a vezetőség nevei nem szerepelnek)
- [x] Szolgáltatásaink `/szolgaltatasaink/` (a 2025/2026-os kínálat; a 2026/2027-eset az óvodának kell elküldenie, a foglalkozásvezetők nevei nem szerepelnek)
- [x] Megszerzett címeink `/megszerzett-cimeink/` (három címet az óvodának még meg kell erősítenie, lásd lent)
- [x] Ebéd `/ebed/` (mind az öt dokumentum fent van, archív mentésből; az óvodának meg kell erősítenie, hogy érvényesek)
- [x] Egészségsarok `/egeszsegsarok/` (csak az óvoda saját bevezetője és egy rövid levegőzés rész; az óvodának még jóvá kell hagynia, a betegségekről és oltásokról szóló cikkek nem kerültek ki)
- [x] Gyermekvédelem `/gyermekvedelem/` (az óvoda 2023-as tájékoztatója alapján; az óvodának még jóvá kell hagynia, a külső szolgálatok elérhetősége hiányzik)
- [x] Írásaink, rólunk írták `/irasaink-rolunk-irtak/` (rövid összefoglalók 2017-es archív mentésből; a teljes szövegekhez engedély kell, az anyanyelvi cikk szövege hiányzik)
- [x] Iskolaérettség `/iskolaerettseg/` (rövidített szöveg; az óvodának még át kell néznie)
- [x] Zöld óvoda `/zold-ovoda/` (a régi oldal 2017-es archív mentése és a mostani programlista alapján; az óvodának még jóvá kell hagynia, és meg kell erősítenie az Örökös Zöld Óvoda címet)
- [x] Alap dokumentumaink `/alap-dokumentumaink/` (a lista kész, de a hét PDF hiányzik, ezért még egyik sem nyitható meg; lásd a hiányzó dokumentumokat)
- [x] Munkaközösségeink `/munkakozossegeink/` (rövid bemutatás a 2023-as tájékoztató alapján; a PDF hiányzik, és az óvodának tisztáznia kell a munkaközösség nevét)
- [x] Büszkeségeink `/buszkesegeink/` (2010 és 2015 közötti eredmények, nevek nélkül, 2017-es archív mentésből; az óvodának még jóvá kell hagynia, és újabb eredmények kellenek)
- [x] Eseményeink képekben `/galeria/` (31 esemény szöveges listája és a képnézegető kész; fénykép még nincs fent: szülői hozzájárulás és teljes méretű képek kellenek)
- [x] Támogatóink `/tamogatoink/` (nevek nélküli köszönet a 2017-es archív mentés alapján és az 1%-os felajánlás; az óvodának még jóvá kell hagynia, a támogatók neve hozzájárulásra vár, a régi képek hiányoznak)
- [x] Tulipán Hírmondó `/havi-hireink/` (a tíz lapszám listája kész, de a PDF-ek hiányoznak, ezért még egyik sem nyitható meg; lásd a hiányzó dokumentumokat)
- [x] Állásajánlataink `/allasajanlataink/` (most nincs meghirdetett állás; az óvodának meg kell erősítenie; új állás az `app/jobs-data.ts` fájlba kerül)

## Jóváhagyásra vár

Az oldal szövege látható, de csak tervezet. Jóváhagyás után vegye fel az `app/sitemap.ts` listájára.

- [ ] Adatvédelmi irányelvek `/adatvedelmi-iranyelvek/` (tervezet, az óvoda írásos jóváhagyására vár; a láblécből elérhető, az oldaltérképen nincs rajta. Az elküldhető kérdések: `scratch/issues/18-adatvedelmi-iranyelvek.md`)

## Hiányzó dokumentumok

A linkek készen állnak. A fájlokat pontosan ezen a néven kell a `public/` mappába tenni:

- [x] `wp-content/uploads/2026/01/2026.januar-1-tol-ervenyes-etkezesi-dijak.pdf`
- [x] `wp-content/uploads/2025/11/NYILATKOZAT2025_ingyenes_ovodai_etkezeshez-osszeg-nelkuli.docx`
- [x] `wp-content/uploads/2025/11/NYILATKOZAT2025-atutalasos-etkezes-befizeteshez.docx`
- [x] `wp-content/uploads/2024/09/spec-etk.pdf`
- [x] `wp-content/uploads/2024/09/tajekoztato.pdf`
- [x] `wp-content/uploads/2024/10/korzethatar.pdf` (2025-05-04-i archív mentésből; az óvoda erősítse meg, hogy érvényes)
- [ ] 1%-os felhívás: a régi `wp-content/uploads/2025/03/CamScanner-2025.-03.-10.-11.23.pdf` címen az archívumban talált változat egy lejárt, 2025-ös iskolai beiratkozási hirdetmény, ezért nem tettük ki, és a link is lekerült. A valódi felhívást az óvodától kell kérni.
- [x] `wp-content/uploads/2026/11/CamScanner-18.11.2026-13.331_1.jpg`: már nem kell, a lejárt áramszünetes hír törölve

Alap dokumentumaink: ez a hét fájl sehonnan nem volt letölthető, az óvodától kell elkérni. Az oldalon addig link nélkül látszanak. Ha egy fájl a helyére került, az `app/documents-data.ts` fájlban a sorából törölni kell a `missing: true` jelölést.

- [ ] `wp-content/uploads/2025/11/Munkaterv-2025-26_s.pdf`
- [ ] `wp-content/uploads/2025/11/Ped.pr_.-2025.09.01_s.pdf`
- [ ] `wp-content/uploads/2025/11/SZMSZ-2025.09.01-1_s.pdf`
- [ ] `wp-content/uploads/2025/11/Hazirend-2025.09.01_s.pdf`
- [ ] `wp-content/uploads/2025/11/Kozzeteteli-lista-2025.10.01.pdf`
- [ ] `wp-content/uploads/2025/11/Gyakornoki-szabalyzat-2025.-09.-01.pdf`
- [ ] `wp-content/uploads/2023/11/kirandulasok_eljarasi_rendje-2023.pdf`

Munkaközösségeink: ezt a fájlt is az óvodától kell elkérni, a bekapcsolása ugyanúgy történik.

- [ ] `wp-content/uploads/2023/12/Fejlesztest-elosegito-Munkakozosseg.pdf`

Tulipán Hírmondó: ez a kilenc fájl sehonnan nem volt letölthető, az óvodától kell elkérni. A lapszámokban gyerekek fényképei és munkatársak nevei vannak, ezért csak hozzájárulással tehetők ki. Ha egy fájl a helyére került, az `app/newsletter-data.ts` fájlban a sorából törölni kell a `missing: true` jelölést.

- [ ] `wp-content/uploads/2026/09/Tulipan-Hirek_Junius_Mehecske-csoport.pdf`
- [ ] `wp-content/uploads/2026/09/Tulipan-Hirek-Napocska-csoport-Majus.pdf`
- [ ] `wp-content/uploads/2026/09/Tulipan-Hirek_Pillango-csoport_Aprilis.pdf`
- [ ] `wp-content/uploads/2026/09/Tulipan-Hirek_Napraforgo-csoport_marcius.pdf`
- [ ] `wp-content/uploads/2026/09/Tulipan-Hirek_Katica-csoport_Februar_pdf.pdf`
- [ ] `wp-content/uploads/2026/01/Tulipan-Hirek-Ozike-csoport-December.pdf`
- [ ] `wp-content/uploads/2025/12/Tulipan-Hirek-Maci-csoport-November2.pdf`
- [ ] `wp-content/uploads/2025/11/Tulipan-hirek-Virag-csoport-Oktober.pdf`
- [ ] `wp-content/uploads/2025/11/Tulipan-hirek-Delfin-csoport-Szeptember.pdf`
- [ ] 2026. január (Halacska csoport): a régi oldalon sem volt PDF, az óvodától kell kérni

## Ellenőrizendő adatok

- [ ] Tíz csoport és a 2025-ben indult gyógypedagógiai csoport, 308 férőhely, 6–18 órás nyitvatartás, évi 5 nevelés nélküli munkanap (a mentett aktuális Bemutatkozunk oldalról)
- [ ] Térítésmentes foglalkozások és éves rendezvények
- [ ] „Óvodavezető” vagy „igazgató”: a régi honlap két oldala eltér, most „Óvodavezető” szerepel
- [ ] Megszerzett címek: az Állatbarát Óvoda és a Boldog Óvoda csak a redesign tervből ismert; az „Örökös Zöld Óvoda” a 2025. októberi Tulipán Hírmondóban is szerepel, a régi főoldal 2026. márciusi címképén viszont csak „Zöld Óvoda” áll
- [ ] Változik-e az étkezési díj 2027. január 1-től?

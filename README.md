# tulipanovoda.hu

A Gyáli Tulipán Óvoda honlapja. Felépítése és technológiája a borbandibarkacs.hu projektet követi: vinext (Next.js-szerű `app/` mappa Vite-on), React, Tailwind CSS és Cloudflare Workers.

## Parancsok

- Telepítés: `npm install`
- Fejlesztés: `npm run dev` (http://localhost:3001)
- Típusellenőrzés: `npx tsc --noEmit`
- Tesztek: `npm test`
- Galéria frissítése: `npm run gallery:sync`
- Build: `npm run build`
- Közzététel a Cloudflare-en: `npm run deploy`
- Előnézet közzététele az aktuális ághoz: `npm run deploy:preview`

## Mit hol lehet módosítani?

| Mit                                                           | Hol                                                                                                                                                                                                                                |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Friss hírek                                                   | `data/news-data.ts`: az új hír a lista elejére kerül                                                                                                                                                                               |
| Állásajánlatok                                                | `data/jobs-data.ts`: a betöltött vagy lejárt állást törölni kell; üres listánál a „nincs meghirdetett állás” szöveg látszik                                                                                                        |
| Étkezési díj és más dokumentumok                              | a fájl a `public/dokumentumok/<oldal>/` mappába (például `public/dokumentumok/ebed/`), a címe a `data/documents-data.ts` fájlba                                                                                                    |
| Hiányzó dokumentum bekapcsolása (például Alap dokumentumaink) | a fájl a `public/` mappába, a `href` szerinti néven; utána a `data/documents-data.ts` fájlban a sorából törölni kell a `missing: true` jelölést                                                                                    |
| Tulipán Hírmondó: új lapszám                                  | a PDF a `public/dokumentumok/havi-hireink/` mappába, a hónap, a csoport és a PDF neve a `data/newsletter-data.ts` listájának elejére. Csak akkor tegye ki, ha a benne szereplő gyerekek fényképéhez és a nevekhez van hozzájárulás |
| Tulipán Hírmondó: hiányzó PDF bekapcsolása                    | a fájl a `public/dokumentumok/havi-hireink/` mappába, a `pdf` szerinti néven; utána a `data/newsletter-data.ts` fájlban a sorából törölni kell a `missing: true` jelölést.                                                         |
| Elérhetőségek, számok, foglalkozások, fényképek               | `data/home-data.ts`                                                                                                                                                                                                                |
| Galéria (Eseményeink képekben)                                | havonta a `npm run gallery:sync` paranccsal, a Drive-mappából; build és közzététel nem kell. Lásd a „Galéria” részt.                                                                                                               |
| Menü                                                          | `data/menu-links.ts`                                                                                                                                                                                                               |
| Aloldalak                                                     | `app/<oldal>/page.tsx`                                                                                                                                                                                                             |

Módosítás után új közzététel szükséges, kivéve a galéria képeit.

## Galéria

A parancs a Google Drive „Publikálható” mappájából olvas, a képeket ezen a gépen alakítja át, és a Cloudflare R2-re tölti fel. A Drive-ra soha nem ír. Node.js 23.6 vagy újabb kell hozzá.

### Havi használat

1. A „Publikálható” mappában minden esemény külön mappa. **A mappa neve szó szerint megjelenik az oldalon az esemény neveként**, például `Környezetvédelmi világnap: 2026 június`. Csak olyan kép kerülhet ide, amelyhez az új honlapra is megvan a szülői hozzájárulás, és a mappa nevében ne legyen gyermeknév.
2. `npm run gallery:sync -- --dry-run`: csak felsorolja a változásokat.
3. `npm run gallery:sync`: feltölti az új képeket, frissíti a galériát, és megerősítés után törli a Drive-ból kivett képeket.

A változás legfeljebb 5 perc múlva látszik a honlapon.

- A képek a fájlnevük sorrendjében jelennek meg. JPEG, PNG és WebP használható, macOS-en HEIC is.
- Az oldalon pontosan azok az események látszanak, amelyeknek van mappája képekkel. Átnevezés vagy törlés után újra futtatni kell a parancsot.
- A legfrissebb esemény van elöl. A parancs a mappa nevéből olvassa ki a dátumot (`2026 június`, `2026. 01. 22`, `2026-06-05`). Ha nincs benne dátum, a mappa létrehozásának napja számít.
- Megszakadt futás után ugyanazt a parancsot kell újra elindítani.
- Hibánál a parancs kiírja, mi maradt ki. Hibás új változatnál a kép korábbi változata marad fent.
- `npm run gallery:sync -- --prune`: megerősítés után törli a már nem használt fájlokat, például ha korábban a törlésre nemmel válaszolt.

### Sürgős képlevétel

1. Vegye ki a képet a „Publikálható” mappából.
2. Futtassa a `npm run gallery:sync` parancsot, és a törlésnél írja be: `igen`. A kiírt `gallery/…` címeket jegyezze fel.
3. A Cloudflare felületén a domainnél: Caching → Configuration → Purge Cache → Custom Purge, a két teljes képcímmel és a `gallery.json` címével.
4. Nyissa meg a régi képcímet privát ablakban: 404-es hibát kell adnia. Aki korábban megnyitotta a képet, annak a böngészője még legfeljebb egy óráig őrizheti.

### Egyszeri beállítás

1. **Drive:** két külön mappa kell, „Feltöltés alatt” és „Publikálható”.
2. **Google Cloud:** egy projektben kapcsolja be a Google Drive API-t, és hozzon létre egy service accountot JSON-kulccsal. A kulcsfájl a projekten kívülre kerüljön. Csak a „Publikálható” mappát ossza meg a service account e-mail-címével, „Megtekintő” joggal.
3. **R2:** két Standard bucket kell, egy publikus és egy privát. A hozzáférési kulcs „Object Read & Write” jogú legyen, és csak erre a két bucketre szóljon. A privát buckethez ne kapcsoljon domaint vagy r2.dev címet.
4. **Saját domain:** a publikus buckethez például `images.tulipanovoda.hu`. Ehhez a domainnek ugyanabban a Cloudflare-fiókban kell lennie.
5. **CORS** a publikus bucketen:

    ```json
    [
        {
            "AllowedOrigins": ["https://tulipanovoda.hu", "https://www.tulipanovoda.hu", "http://localhost:3001"],
            "AllowedMethods": ["GET"],
            "MaxAgeSeconds": 3600
        }
    ]
    ```

6. A képek címe a `lib/gallery-url.ts` fájlba kerül. Ez után egyszer közzé kell tenni a honlapot. Amíg üres, az oldal azt írja, hogy a képek hamarosan felkerülnek.
7. A projekt mappájában egy `.env.local` fájl kell (a Git figyelmen kívül hagyja):

    ```
    GOOGLE_APPLICATION_CREDENTIALS=
    GOOGLE_DRIVE_FOLDER_ID=
    R2_ENDPOINT=https://<fiókazonosító>.r2.cloudflarestorage.com
    R2_ACCESS_KEY_ID=
    R2_SECRET_ACCESS_KEY=
    R2_PUBLIC_BUCKET=
    R2_PRIVATE_BUCKET=
    ```

### Költség

A cél havi 0 Ft, az R2 ingyenes keretén belül. **A keret túllépése számlázható, az R2-n nincs garantált költségplafon.** A parancs 9 GB felett leáll, de csak ezt a két bucketet látja, a fiók többi bucketjét és az olvasások számát nem. Ezért időnként nézze meg a Cloudflare felületén az R2 → Overview oldalon a tárhelyet és a műveletek számát, és állítson be számlázási értesítést.

## Közzététel előtt

- Az `OLDALAK-ELLENORZOLISTA.md` nyitott pontjai.
- Az adatvédelmi oldal tervezet: az óvodának ellenőriznie és írásban jóvá kell hagynia. Utána a hatálybalépés dátumát be kell írni, a „TERVEZET” megjegyzést törölni kell az `app/adatvedelmi-iranyelvek/page.tsx` fájlból, és az oldalt fel kell venni az `app/sitemap.ts` listájára. Az elküldhető kérdések: `scratch/issues/18-adatvedelmi-iranyelvek.md`.
- A Cloudflare-fiókban ne legyen bekapcsolva sütit vagy szkriptet hozzáadó mérés vagy védelem, mert az adatvédelmi oldal szerint a honlap ilyet nem használ.
- Galéria képekkel: az óvoda írásos megerősítése a szülői hozzájárulásokról, és az adatvédelmi oldal kiegészítése a fényképekkel, a Google Drive-val és a képek tárhelyével.

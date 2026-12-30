# A Tulipán Óvoda galériájának kézi frissítése

Claude, valósítsd meg ezt a tervet a meglévő projektben. A cél, hogy az egyszeri bevezetés után Viktor havonta egy helyi paranccsal frissíthesse a /galeria/ oldalt. A fotófrissítéshez ne kelljen build, commit vagy deploy. Ne készíts cront, GitHub Actionst, adminfelületet vagy publikus szinkronizáló végpontot.

## 1. Korlátok és előkészítés

- Kövesd a CLAUDE.md és AGENTS.md előírásait. Mielőtt az oldalhoz vagy klienskomponenshez nyúlsz, olvasd el a telepített Next.js App Router útmutatóinak 03, 04 és 05 fejezetét, majd a vinext README API coverage és Known gaps részeit. Hagyd érintetlenül a más feladatokhoz tartozó módosításokat.
- A havi cél 0 Ft. Helyi Node.js és Sharp végezze a feldolgozást. Google Drive API Standard és R2 Standard legyen a tervezett infrastruktúra. Fizetős szolgáltatást ne aktiválj. Az R2 kerettúllépése számlázható. Ha a követelmény garantált költségplafon, R2-vel ne induljon élesben, amíg ez nem biztosított.
- A fejlesztés és tesztelés működjön valódi kulcsok és gyermekfotók nélkül. Ne tölts fel éles képeket, ne törölj távoli objektumokat és ne deployolj a fejlesztés részeként.

## 2. Egyszeri konfiguráció

Dokumentáld a README-ben a következő lépéseket és adj kitöltetlen környezeti változó mintát. A repó figyelmen kívül hagyja a .env* fájlokat, ezért a mintát a README-be írd.

- A Drive-on legyen két külön mappa, „Feltöltés alatt” és „Publikálható”. Csak az utóbbit osszák meg olvasásra a service accounttal. Kizárólag az új honlapra jóváhagyott fotók kerüljenek ide. Az eredeti Drive-fájlok maradjanak privátak.
- Helyi konfiguráció a .env.local fájlban. GOOGLE_APPLICATION_CREDENTIALS mutasson a repón kívüli kulcsfájlra. További változók GOOGLE_DRIVE_FOLDER_ID, R2_ENDPOINT, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_PUBLIC_BUCKET, R2_PRIVATE_BUCKET. A jogosultságokat korlátozd az érintett bucketekre. A titkok ne kerüljenek a kliensbe, naplóba vagy Gitbe.
- A publikus R2 bucket saját domainje például https://images.tulipanovoda.hu lehet. Csak a kész WebP-ket és a gallery.json fájlt szolgálja ki. Engedélyezd a JSON olvasását a honlap és a helyi fejlesztői oldal originjéről CORS-szal. Ellenőrizd a CSP-t is. A második bucket kizárólag privát állapotot tároljon.

## 3. Helyi TypeScript parancs

Adj hozzá gallery:sync npm scriptet. Javasolt fejlesztői függőségek a tsx, googleapis, sharp és @aws-sdk/client-s3. A scripts/gallery/ alatt különítsd el a Drive-olvasást, a változások meghatározását, a képfeldolgozást és az R2-műveleteket. Ne importáld ezeket a webalkalmazásból.

| Parancs | Eredmény |
| --- | --- |
| npm run gallery:sync -- --dry-run | Csak olvas és felsorolja a tervezett módosításokat |
| npm run gallery:sync | Feldolgozza és publikálja a változásokat |
| npm run gallery:sync -- --prune | Megerősítés után eltávolítja a már nem használt távoli képeket |

### Feldolgozási sorrend

1. A kijelölt gyökér közvetlen eseménymappáit és azok közvetlen képfájljait listázd. Kezeld a lapozást, hagyd ki a kukázott elemeket és parancsikonokat. Fogadd el a „2026-12-06 - Mikulás az óvodában” és „2026-12 - Advent” formátumot. Ellenőrizd a valódi dátumot. Hibás név vagy üres új mappa esetén figyelmeztess, ne hozz létre üres albumot.
2. A privát állapotban Drive mappa- és fájlazonosítót, tartalmi ellenőrzőösszeget, ennek hiányában módosítási időt, feldolgozási verziót és kimeneti kulcsokat tárolj. Mappanév változásakor csak az esemény adatait frissítsd. Változatlan képet ne tölts le. Ugyanaz a futás másodszor nulla írást végezzen.
3. Csak új vagy módosult JPEG, PNG és WebP képeket dolgozz fel. Más formátumot, például HEIC-et, külön jelezz. Sharp segítségével alkalmazd az EXIF-tájolást, távolítsd el a metaadatokat, tartsd meg a képarányt és ne nagyíts. Nagy kép legfeljebb 1600 × 1600, WebP 82-es minőséggel. Előnézet legfeljebb 480 × 480, WebP 75-ös minőséggel. A tényleges kimeneti méreteket mentsd.
4. Olyan verziózott objektumkulcsokat használj, amelyek nem fedik fel a Drive-azonosítókat, eredeti fájlneveket vagy gyermekneveket. Feltöltés előtt ellenőrizd a várható csúcstárhelyet a régi változatokkal együtt. 9 GB felett állj le. Ez helyi óvintézkedés, a fiók más bucketjeit és olvasási díjait nem korlátozza. Dokumentáld a fiókszintű használat ellenőrzését.
5. Csak sikeres feltöltések után cseréld le egyetlen írással a publikus gallery.json fájlt. Utána mentsd a privát állapotot. Legyen újrafuttatható megszakítás után. Hiányos Drive-lista, váratlanul üres gyökér vagy feltöltési hiba ne írhassa felül az előző galériát. Hibás kép esetén jelezd a problémát és őrizd meg a korábbi érvényes változatot, ha volt.
6. Teljes sikeres listázás után a Drive-ból kivett fotókat vedd ki a galériából. A fájlok fizikai törléséhez külön --prune kelljen. Mutasd a törlendő elemeket, és csak a script által kezelt, már nem hivatkozott fájlokat töröld. A Drive-ra soha ne írj. Visszavont hozzájárulás esetére dokumentáld az azonnali törlést, a CDN gyorsítótár ürítését és a korábbi URL ellenőrzését. A listából kivett kép a törlésig közvetlen URL-en elérhető maradhat.
7. A végén magyar összesítés mutassa az új, módosult, kihagyott, eltávolított és hibás elemek számát, valamint a tárhelyváltozást. Hibánál legyen nem nulla a kilépési kód.

## 4. A galéria bekötése

A vite.config.ts minden útvonalat előre renderel. Ezt hagyd meg. Az app/galeria/page.tsx maradjon szerverkomponens a meglévő metaadatokkal és ContentPage kerettel. A statikus eseményeket add át egy kis klienskomponensnek. Az első renderben ezek jelenjenek meg, majd a böngésző kérje le közvetlenül a publikus JSON-t. Ne legyen szükség saját API-ra.

Példa a publikus adatszerkezetre, a képútvonalak a beállított képhosthoz képest relatívak.

```json
{
  "version": 1,
  "events": [{
    "id": "evt_7f23",
    "title": "Mikulás az óvodában",
    "date": "2026-12-06",
    "photos": [{
      "image": "gallery/a84c/full.webp",
      "thumbnail": "gallery/a84c/thumb.webp",
      "alt": "Mikulás az óvodában – 1. kép",
      "width": 1600,
      "height": 1067
    }]
  }]
}
```

- Ellenőrizd a JSON sémáját és a képútvonalakat. Hálózati vagy adathibánál maradjon olvasható a statikus lista. A JSON gyorsítótárazása legfeljebb 5 perc legyen. A képekhez használj verziózott URL-t és a visszavonhatóság miatt rövid böngészőcache-t.
- A data/gallery-data.ts meglévő eseményeit tartsd meg. Azonos hónap és normalizált cím esetén csak egyértelmű egyezéskor egyesíts, eltérő konkrét napokat ne vonj össze. A pontosabb dátumot használd. A legfrissebb esemény legyen legfelül. A dátumot csak rendezéshez és egyeztetéshez használd, az oldalon ne jelenítsd meg. A bal oldali hónaposzlop helyét is használja ki a képsor. A hasPhotos értékét az aktuális listából számold újra.
- A components/event-photos/event-photos.tsx most mindkét képhez /images/ előtagot illeszt. Külön kezeld a régi helyi és az új távoli forrást. A képsorban csak előnézetet tölts be, a nagy képet a párbeszédablak megnyitásakor. Maradjon a billentyűzetes navigáció és az Esc.

### Eseményenként külön Embla Carousel

- Használd az `embla-carousel-react` csomagot. Minden esemény önálló, teljes tartalomszélességű blokk legyen. A képsor fölött balra igazítva, nagy, félkövér, a honlap bordó színével jelenjen meg kizárólag az esemény címe, például „Környezetvédelmi világnap”. Kép nélküli eseménynél csak a címsor jelenjen meg.
- Az előnézetek egyetlen vízszintes sorban, egyenletes térközzel jelenjenek meg. A javasolt kiosztás a rendelkezésre álló szélesség alapján 1100 px-től 4, 800 px-től 3, 480 px-től 2, alatta 1 kép. Azonos, körülbelül 7:5 képarányú keretet és `object-fit: cover` beállítást használj. Nagyításkor a teljes fotó látszódjon vágás nélkül.
- A képsor alatt vékony elválasztó vonal, alatta jobbra igazított számozott lapozó legyen. Az aktív oldalszám zöld, a többi jól olvasható szürke. Hosszú listánál használj három pontot. Legyen „Előző” és „Következő” gomb, a széleken megfelelően letiltva. Ha minden kép elfér, rejtsd el a lapozót.
- Egyszerre egy látható képcsoportot lapozz. A számozás az Embla tényleges lapozási pontjait kövesse húzás és átméretezés után is. Ne legyen automatikus lejátszás vagy végtelen körbeforgás. Mobilon lehessen ujjal húzni. A vezérlők legyenek billentyűzettel elérhetők, látható fókusszal és az aktív oldalon `aria-current="page"` jelöléssel.
- Kattintásra a meglévő nagyító pontosan a kiválasztott fotón nyíljon meg. A képek között egyesével lehessen lépkedni. A képsorok állapota egymástól független legyen.

## 5. Átvételi feltételek

- Próbáld ki az Emblát 0, 1, 4, 5 és 13 képpel. Ellenőrizd az utolsó, részleges csoportot, a mobilos húzást, az átméretezést és a nagyítást a második lapról. Az egyik esemény lapozása ne mozdítsa el a másikat.
- Automatizált teszt fedje a dátumértelmezést, lapozást, duplikációt, átnevezést, módosítást, törlést, megszakadt feltöltést és a dry-run írásmentességét.
- Tesztelj álló, fekvő, elforgatott, kisméretű és hibás mintaképpel. Ellenőrizd a WebP-formátumot, a méreteket és a GPS-adatok hiányát.
- Futtasd a projekt tesztjeit, az npx tsc --noEmit és npm run build parancsokat. Az előre renderelt oldalon próbáld ki, hogy a teszt JSON cseréje új build nélkül megjelenik. Ellenőrizd mobilon és asztali nézetben is.
- Add át a módosított fájlok listáját, a teszteredményeket, az egyszeri beállításokat és a havi használat rövid leírását. Külön jelezd, ha valamit csak tesztadatokkal ellenőriztél.

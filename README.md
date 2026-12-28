# tulipanovoda.hu

A Gyáli Tulipán Óvoda honlapja. Felépítése és technológiája a borbandibarkacs.hu projektet követi: vinext (Next.js-szerű `app/` mappa Vite-on), React, Tailwind CSS és Cloudflare Workers.

## Parancsok

- Telepítés: `npm install`
- Fejlesztés: `npm run dev` (http://localhost:3001)
- Típusellenőrzés: `npx tsc --noEmit`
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
| Galéria (Eseményeink képekben)                                | a kép a `public/images/galeria/<esemény>/` mappába, a sora a `data/gallery-data.ts` fájlba, az esemény `photos` listájába. Csak szülői hozzájárulással, gyermek neve nélkül                                                        |
| Menü                                                          | `data/menu-links.ts`                                                                                                                                                                                                               |
| Aloldalak                                                     | `app/<oldal>/page.tsx`                                                                                                                                                                                                             |

Módosítás után új közzététel szükséges.

## Közzététel előtt

- Az `OLDALAK-ELLENORZOLISTA.md` nyitott pontjai.
- Az adatvédelmi oldal tervezet: az óvodának ellenőriznie és írásban jóvá kell hagynia. Utána a hatálybalépés dátumát be kell írni, a „TERVEZET” megjegyzést törölni kell az `app/adatvedelmi-iranyelvek/page.tsx` fájlból, és az oldalt fel kell venni az `app/sitemap.ts` listájára. Az elküldhető kérdések: `scratch/issues/18-adatvedelmi-iranyelvek.md`.
- A Cloudflare-fiókban ne legyen bekapcsolva sütit vagy szkriptet hozzáadó mérés vagy védelem, mert az adatvédelmi oldal szerint a honlap ilyet nem használ.

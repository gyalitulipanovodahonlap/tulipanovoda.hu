# Agent instructions

## Always check the Next.js docs first

This site uses the Next.js App Router API, and that API differs between versions and from your training data. **Before writing or changing anything that touches a Next.js convention or a `next/*` import, read the matching guide in `node_modules/next/dist/docs/`** (start with `01-app/`; ignore `02-pages/`). Heed deprecation notices. If the folder is missing, run `npm install`.

| Working on | Read (under `node_modules/next/dist/docs/01-app/`) |
| --- | --- |
| Pages, layouts, links | `01-getting-started/03-layouts-and-pages.md`, `04-linking-and-navigating.md` |
| `"use client"` | `01-getting-started/05-server-and-client-components.md` |
| Titles, descriptions, sharing | `01-getting-started/14-metadata-and-og-images.md`, `03-api-reference/04-functions/generate-metadata.md` |
| 404 and error pages | `03-api-reference/03-file-conventions/not-found.md`, `error.md` |
| `next.config.ts` | `03-api-reference/05-config/01-next-config-js/` |
| Before a release | `02-guides/production-checklist.md` |

## Then check vinext

The site is built and served by [vinext](node_modules/vinext/README.md) on Vite and Cloudflare Workers, not by Next.js. The docs describe the API; vinext decides what works. Check "API coverage" and the known gaps in `node_modules/vinext/README.md` before using a feature.

- `next` is a dev dependency only for its docs. Never run `next dev` or `next build`. Keep its version equal to the one in `node_modules/vinext/next-package.json` when upgrading vinext.
- Commands: `npm run dev`, `npm run build`, `npx tsc --noEmit`.

## Where this project differs from the docs on purpose

- **Images** are plain `<img>`, with `width` and `height` or a fixed CSS size. There is no image optimizer, so `next/image` adds nothing.
- **Fonts** are self-hosted in `public/fonts` with `@font-face` in `app/globals.css` and preloaded in the layout. vinext injects `next/font` at runtime.
- **Error pages** receive `reset`, not `unstable_retry`.

## Project conventions

- Header and footer live in `app/layout.tsx`. Every page renders its own `<main id="tartalom">`, the target of the skip link.
- Inner pages export `metadata = pageMetadata(title, description)`; the layout's title template adds the site name.
- Internal pages use `<Link>`; files use `<a>`. Use `SiteLink` when the target comes from data.
- Keep components on the server unless they need state or browser events.
- A finished new page also goes into `app/sitemap.ts`.
- Visible text is Hungarian.

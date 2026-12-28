import type { MetadataRoute } from 'next'
import { SITE_URL } from '../lib/site-url'

// Only pages with real content. Add a page here when its text replaces the ComingSoon notice.
const routes = [
    '/',
    // "/adatvedelmi-iranyelvek/" is still a draft (TERVEZET). Add it here once the kindergarten has approved the text.
    '/alap-dokumentumaink/',
    '/allasajanlataink/',
    '/bemutatkozunk/',
    '/buszkesegeink/',
    '/ebed/',
    '/egeszsegsarok/',
    '/galeria/',
    '/gyermekvedelem/',
    '/havi-hireink/',
    '/irasaink-rolunk-irtak/',
    '/iskolaerettseg/',
    '/megszerzett-cimeink/',
    '/munkakozossegeink/',
    '/szolgaltatasaink/',
    '/tamogatoink/',
    '/zold-ovoda/',
]

export default function sitemap(): MetadataRoute.Sitemap {
    return routes.map((path) => ({ url: new URL(path, SITE_URL).href }))
}

import type { Metadata } from 'next'
import { SITE_URL } from '../lib/site-url'
import SiteFooter from '@/components/site-footer/site-footer'
import SiteHeader from '@/components/site-header/site-header'
import './globals.css'
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
            { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        ],
        apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    title: { default: 'Gyáli Tulipán Óvoda', template: '%s – Gyáli Tulipán Óvoda' },
    description:
        'A Gyáli Tulipán Óvoda honlapja: hírek, étkezési díjak, nyomtatványok és elérhetőségek. 2360 Gyál, Tulipán utca 23.',
    openGraph: {
        type: 'website',
        locale: 'hu_HU',
        siteName: 'Gyáli Tulipán Óvoda',
        images: [{ url: '/images/fobejarat.jpg', width: 1200, height: 730, alt: 'A Tulipán Óvoda főbejárata' }],
    },
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang='hu'>
            <head>
                {/* Hungarian needs both files: ő and ű are in latin-ext. */}
                <link rel='preload' href='/fonts/epunda-sans-latin.woff2' as='font' type='font/woff2' crossOrigin='anonymous' />
                <link
                    rel='preload'
                    href='/fonts/epunda-sans-latin-ext.woff2'
                    as='font'
                    type='font/woff2'
                    crossOrigin='anonymous'
                />
            </head>
            <body>
                <SiteHeader />
                {children}
                <SiteFooter />
            </body>
        </html>
    )
}

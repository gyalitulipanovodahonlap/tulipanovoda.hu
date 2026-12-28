import Link from 'next/link'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('Az oldal nem található', 'A keresett oldal nem található a Gyáli Tulipán Óvoda honlapján.')

export default function NotFound() {
    return (
        <ArticlePage>
            <p>Lehet, hogy a keresett oldal elköltözött, vagy elírás van a címében.</p>
            <p>
                Induljon el a <Link href='/'>főoldalról</Link>, vagy válasszon a fenti menüből. Ha így sem találja, amit keres,
                hívjon vagy írjon nekünk az alábbi elérhetőségeken.
            </p>
        </ArticlePage>
    )
}

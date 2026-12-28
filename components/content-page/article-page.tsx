import type { ReactNode } from 'react'
import ContentPage, { articleStyles } from './content-page'

/** Inner page made of plain text sections. */
export default function ArticlePage({ children }: { children: ReactNode }) {
    return (
        <ContentPage>
            <div className={articleStyles}>{children}</div>
        </ContentPage>
    )
}

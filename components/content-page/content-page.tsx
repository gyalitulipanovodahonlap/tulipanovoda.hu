import type { ReactNode } from 'react'

export const articleStyles =
    'max-w-[760px] text-lg [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-[clamp(26px,3vw,36px)] [&_h2]:leading-[1.15] [&_h2]:text-balance [&_h2]:text-brand [&_h2:first-child]:mt-0 [&_h3]:mt-8 [&_h3]:mb-2.5 [&_h3]:text-[22px] [&_h3]:leading-[1.25] [&_h3]:text-brand-green [&_p]:mb-5 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_a]:font-bold [&_a]:wrap-anywhere [&_a]:text-brand-green [&_a]:underline'

/** Inner page: a white panel that scrolls over the illustrated garden, like the news on the homepage. With `fill`, a child can grow to the bottom of the panel; `wide` gives photos more room. */
export default function ContentPage({
    children,
    fill = false,
    wide = false,
}: {
    children: ReactNode
    fill?: boolean
    wide?: boolean
}) {
    return (
        <main id='tartalom' className='page-garden'>
            <div className='page-garden-art' aria-hidden='true' />
            <div className={`page-panel ${wide ? 'page-panel-wide' : ''}`}>
                <div
                    className={`page-scroll news-scroll focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand-green ${fill ? 'flex flex-col' : ''}`}
                    tabIndex={0}
                    role='region'
                    aria-label='Az oldal tartalma, görgethető'
                >
                    {children}
                </div>
            </div>
        </main>
    )
}

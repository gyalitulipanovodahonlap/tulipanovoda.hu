import Link from 'next/link'
import SiteLink from '@/components/ui/site-link'
import { news } from '@/data/news-data'

export default function NewsFeed() {
    return (
        <div className='mx-auto flex h-[440px] w-full max-w-[680px] flex-none flex-col overflow-hidden rounded-[20px] bg-white text-left min-[1101px]:h-auto min-[1101px]:min-h-0 min-[1101px]:max-w-none min-[1101px]:flex-1'>
            <div className='flex flex-none flex-wrap items-center justify-between gap-x-4 px-6 py-2.5'>
                <h2 className='text-[26px] leading-[1.2] text-brand-green'>Friss hírek</h2>
                <Link
                    href='/havi-hireink/'
                    className='inline-flex min-h-11 items-center text-base font-bold text-brand-green underline'
                >
                    Tulipán Hírmondó
                </Link>
            </div>
            <div
                className='news-scroll mr-1.5 min-h-0 flex-1 overflow-y-scroll px-6 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand-green'
                tabIndex={0}
                role='region'
                aria-label='Friss hírek, görgethető lista'
            >
                <ul>
                    {news.map((item) => (
                        <li key={item.title} className={`border-t-2 border-mint pt-[18px] ${item.link ? 'pb-1.5' : 'pb-[18px]'}`}>
                            <p className='text-[15px] text-muted'>{item.date}</p>
                            <h3 className='mt-0.5 mb-1.5 text-[22px] leading-[1.2] text-balance text-brand'>{item.title}</h3>
                            <p className='text-base leading-normal'>{item.text}</p>
                            {item.link && (
                                <SiteLink
                                    href={item.link.href}
                                    className='inline-flex min-h-11 items-center font-bold text-brand-green underline'
                                >
                                    {item.link.label}
                                </SiteLink>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

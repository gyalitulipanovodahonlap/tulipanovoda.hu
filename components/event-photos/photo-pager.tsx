import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'

type Props = { title: string; count: number; selected: number; onSelect: (page: number) => void }

/** The first, the last and the pages around the selected one; null stands for the pages left out. */
function visiblePages(count: number, selected: number) {
    if (count <= 7) return Array.from({ length: count }, (_, page) => page)
    const start = Math.min(Math.max(selected - 1, 1), count - 4)
    const from = selected <= 2 ? 1 : start
    const to = selected <= 2 ? 3 : selected >= count - 3 ? count - 2 : selected + 1
    const pages: (number | null)[] = [0]
    if (from > 1) pages.push(null)
    for (let page = from; page <= to; page++) pages.push(page)
    if (to < count - 2) pages.push(null)
    return [...pages, count - 1]
}

const step =
    'inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-2 font-bold text-brand-green aria-disabled:cursor-default aria-disabled:text-muted aria-disabled:opacity-60'

/** The buttons at the ends stay focusable (aria-disabled), so keyboard users do not lose their place. */
export default function PhotoPager({ title, count, selected, onSelect }: Props) {
    const go = (page: number) => {
        if (page >= 0 && page < count) onSelect(page)
    }
    return (
        <nav aria-label={`${title}, képek lapozása`} className='mt-4 flex justify-end border-t border-mint pt-2'>
            <ul role='list' className='flex flex-wrap items-center justify-end gap-1'>
                <li>
                    <button type='button' className={step} aria-disabled={selected === 0} onClick={() => go(selected - 1)}>
                        <ChevronLeft aria-hidden='true' className='size-5' />
                        Előző
                    </button>
                </li>
                {visiblePages(count, selected).map((page, i) => (
                    <li key={page ?? `gap-${i}`}>
                        {page === null ? (
                            <span className='px-1 text-muted'>…</span>
                        ) : (
                            <button
                                type='button'
                                aria-label={`${page + 1}. oldal`}
                                aria-current={page === selected ? 'page' : undefined}
                                className='grid size-11 cursor-pointer place-items-center rounded-full text-muted hover:bg-mint aria-[current=page]:bg-brand-green aria-[current=page]:font-bold aria-[current=page]:text-white'
                                onClick={() => go(page)}
                            >
                                {page + 1}
                            </button>
                        )}
                    </li>
                ))}
                <li>
                    <button
                        type='button'
                        className={step}
                        aria-disabled={selected === count - 1}
                        onClick={() => go(selected + 1)}
                    >
                        Következő
                        <ChevronRight aria-hidden='true' className='size-5' />
                    </button>
                </li>
            </ul>
        </nav>
    )
}

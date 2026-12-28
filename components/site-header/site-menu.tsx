'use client'
import { useState, type KeyboardEvent, type MouseEvent } from 'react'
import { usePathname } from 'next/navigation'
import ChevronDown from 'lucide-react/icons/chevron-down'
import { menu, type MenuItem } from '@/data/menu-links'
import SiteLink from '@/components/ui/site-link'

// The site's links end in a slash, but the router may report the path without one.
const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

// One list for both sizes: a row with dropdowns above 1100px, a "Menü" panel below.
export default function SiteMenu() {
    const pathname = withSlash(usePathname())
    const [open, setOpen] = useState(false)
    const [submenu, setSubmenu] = useState('')
    const close = () => {
        setOpen(false)
        setSubmenu('')
    }
    // Focus keeps a dropdown open, and going to the current page does not reload it, so drop the focus too.
    const onNavigate = (event: MouseEvent<HTMLAnchorElement>) => {
        event.currentTarget.blur()
        close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') close()
    }

    return (
        <>
            <button
                type='button'
                className='inline-flex min-h-12 cursor-pointer items-center rounded-xl bg-brand-green px-5 font-bold text-white min-[1101px]:hidden'
                aria-expanded={open}
                aria-controls='fomenu'
                onClick={() => setOpen(!open)}
            >
                Menü
            </button>
            <nav
                id='fomenu'
                aria-label='Főmenü'
                onKeyDown={onKeyDown}
                className={`${open ? 'block' : 'hidden'} w-full min-[1101px]:block min-[1101px]:w-auto`}
            >
                <ul className='flex flex-col min-[1101px]:flex-row min-[1101px]:justify-end min-[1101px]:gap-x-[clamp(10px,1.45vw,24px)]'>
                    {menu.map((item) => (
                        <Item
                            key={item.label}
                            item={item}
                            pathname={pathname}
                            expanded={submenu === item.label}
                            onToggle={() => setSubmenu(submenu === item.label ? '' : item.label)}
                            onNavigate={onNavigate}
                        />
                    ))}
                </ul>
            </nav>
        </>
    )
}

function Item({
    item,
    pathname,
    expanded,
    onToggle,
    onNavigate,
}: {
    item: MenuItem
    pathname: string
    expanded: boolean
    onToggle: () => void
    onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
    // The dropdown is usually closed, so its parent is underlined too when one of its pages is open.
    const active = item.href === pathname || item.children?.some((link) => link.href === pathname)

    return (
        <li className='group relative flex flex-wrap items-center justify-between border-t border-mint min-[1101px]:flex-nowrap min-[1101px]:border-0'>
            <SiteLink
                href={item.href}
                onClick={onNavigate}
                aria-current={item.href === pathname ? 'page' : undefined}
                className={`${active ? 'underline' : ''} flex min-h-12 flex-1 items-center text-lg leading-[1.3] font-bold text-brand-green hover:underline min-[1101px]:min-h-11 min-[1101px]:text-[15px]`}
            >
                {item.label}
            </SiteLink>
            {item.children && (
                <>
                    <button
                        type='button'
                        className='grid size-12 cursor-pointer place-items-center text-brand-green min-[1101px]:h-11 min-[1101px]:w-7'
                        aria-label={`${item.label} almenü`}
                        aria-expanded={expanded}
                        onClick={onToggle}
                    >
                        <ChevronDown className='size-[18px]' strokeWidth={3} aria-hidden='true' />
                    </button>
                    <ul
                        className={`${expanded ? 'block' : 'hidden'} mb-2.5 w-full rounded-[14px] bg-brand-yellow py-2 min-[1101px]:absolute min-[1101px]:top-full min-[1101px]:-left-4 min-[1101px]:z-10 min-[1101px]:mb-0 min-[1101px]:w-[290px] min-[1101px]:rounded-t-none min-[1101px]:group-focus-within:block min-[1101px]:group-hover:block`}
                    >
                        {item.children.map((link) => (
                            <li key={link.href}>
                                <SiteLink
                                    href={link.href}
                                    onClick={onNavigate}
                                    aria-current={link.href === pathname ? 'page' : undefined}
                                    className='flex min-h-12 items-center px-4 py-1.5 text-lg leading-[1.3] font-bold text-[#1f5a0e] hover:bg-white hover:underline aria-[current=page]:underline min-[1101px]:min-h-11 min-[1101px]:text-[15px]'
                                >
                                    {link.label}
                                </SiteLink>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </li>
    )
}

import Link from 'next/link'
import type { ComponentType, ReactNode } from 'react'
import Clock from 'lucide-react/icons/clock'
import Mail from 'lucide-react/icons/mail'
import MapPin from 'lucide-react/icons/map-pin'
import Phone from 'lucide-react/icons/phone'
import { contact } from '@/data/home-data'

const contactLink = 'inline-block py-1 font-bold underline underline-offset-4 focus-visible:outline-white'

function FooterColumn({
    icon: Icon,
    title,
    children,
}: {
    icon: ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>
    title: string
    children: ReactNode
}) {
    return (
        <div>
            <Icon className='mx-auto size-11 text-brand-yellow' aria-hidden='true' />
            <h2 className='mt-4 mb-2 text-2xl leading-[1.25]'>{title}</h2>
            {children}
        </div>
    )
}

export default function SiteFooter() {
    return (
        <footer id='kapcsolat' className='bg-brand-green px-[max(5vw,20px)] pt-12 pb-9 text-white'>
            <address className='mx-auto grid max-w-[1240px] gap-x-8 gap-y-10 text-center not-italic min-[600px]:grid-cols-2 min-[1100px]:grid-cols-4'>
                <FooterColumn icon={MapPin} title='Címünk'>
                    <p>{contact.address}</p>
                </FooterColumn>
                <FooterColumn icon={Phone} title='Telefon'>
                    <a href={contact.phoneHref} className={`${contactLink} -mt-1`}>
                        {contact.phone}
                    </a>
                </FooterColumn>
                <FooterColumn icon={Mail} title='E-mail'>
                    <ul className='grid gap-3'>
                        {contact.emails.map(([label, email]) => (
                            <li key={email}>
                                <div className='text-[15px]'>{label}</div>
                                <a href={`mailto:${email}`} className={`${contactLink} text-[15px]`}>
                                    {email}
                                </a>
                            </li>
                        ))}
                    </ul>
                </FooterColumn>
                <FooterColumn icon={Clock} title='Nyitvatartás'>
                    <p>{contact.hours}</p>
                </FooterColumn>
            </address>
            <div className='mx-auto mt-10 max-w-[1240px] border-t border-white/40 pt-7 text-center'>
                <p>© Gyáli Tulipán Óvoda - Minden jog fenntartva!</p>
                <p className='mt-1 text-[15px]'>
                    OM azonosító: 200771 ·{' '}
                    <Link className='underline underline-offset-4 focus-visible:outline-white' href='/adatvedelmi-iranyelvek/'>
                        Adatvédelmi irányelvek
                    </Link>
                </p>
            </div>
        </footer>
    )
}

import Link from 'next/link'
import SiteMenu from './site-menu'

export default function SiteHeader() {
    return (
        <>
            <a className='fixed -top-20 left-4 z-50 bg-white p-4 focus:top-3' href='#tartalom'>
                Ugrás a tartalomra
            </a>
            <header className='bg-white px-[max(3vw,16px)] py-2'>
                <div className='mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-5'>
                    <Link href='/' className='block shrink-0'>
                        <img
                            src='/images/tulipan-logo.png'
                            alt='Gyáli Tulipán Óvoda – főoldal'
                            width='68'
                            height='67'
                            className='block h-[67px] w-[68px]'
                        />
                    </Link>
                    <SiteMenu />
                </div>
            </header>
        </>
    )
}

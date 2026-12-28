'use client'
import { useEffect } from 'react'

// vinext 1.4.1 passes only `reset`, not the `unstable_retry` prop from the Next.js docs.
export default function ErrorPage({ error, reset }: { error: unknown; reset: () => void }) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <main id='tartalom' className='mx-auto max-w-[760px] px-5 py-[clamp(48px,7vw,96px)] text-lg'>
            <h1 className='text-[clamp(34px,5vw,60px)] leading-[1.05] text-balance text-brand'>Hiba történt</h1>
            <p className='mt-5'>Az oldalt most nem sikerült megjeleníteni. Kérjük, próbálja újra.</p>
            <button
                type='button'
                onClick={reset}
                className='mt-6 inline-flex min-h-12 cursor-pointer items-center rounded-xl bg-brand-green px-5 font-bold text-white'
            >
                Újrapróbálom
            </button>
        </main>
    )
}

import ContentPage from '@/components/content-page/content-page'
import { pageMetadata } from '@/lib/page-metadata'
import { paidActivities } from '@/data/home-data'
import ActivityCards from '@/components/activity-cards/activity-cards'

export const metadata = pageMetadata('Szolgáltatásaink', 'Térítésmentes és térítéses foglalkozások a Gyáli Tulipán Óvodában.')

const heading = 'mb-3 text-[clamp(26px,3vw,36px)] leading-[1.15] text-balance text-brand'
const panel = 'rounded-[20px] p-[clamp(12px,2vw,28px)]'

export default function Page() {
    return (
        <ContentPage>
            <p className='max-w-[760px] text-lg'>
                Ez a <strong>2025/2026-os nevelési év</strong> kínálata. Az aktuális foglalkozásokról és időpontokról a csoportos
                óvodapedagógusok adnak felvilágosítást.
            </p>
            <section className='mt-10'>
                <h2 className={heading}>Térítésmentes szolgáltatásaink</h2>
                <p className='mb-6 max-w-[760px] text-lg'>
                    Ezekért a szülőknek nem kell külön fizetniük. A Bozsik Program, a néphagyományőrzés, a zene-ovi és az Ügyes
                    kezek a tehetséggondozó műhelyeink.
                </p>
                <div className={`${panel} bg-mint`}>
                    <ActivityCards />
                </div>
            </section>
            <section className='mt-14'>
                <h2 className={heading}>Térítéses szolgáltatásaink</h2>
                <p className='mb-6 max-w-[760px] text-lg'>Ezekért a foglalkozásokért külön kell fizetni.</p>
                <div className={`${panel} bg-[#ffe99a]`}>
                    <ActivityCards items={paidActivities} basis='flex-[1_1_max(150px,16%)]' />
                </div>
            </section>
        </ContentPage>
    )
}

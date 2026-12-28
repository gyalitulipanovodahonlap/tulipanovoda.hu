import ContentPage from '@/components/content-page/content-page'
import { galleryEvents, type GalleryEvent } from '@/data/gallery-data'
import { pageMetadata } from '@/lib/page-metadata'
import EventPhotos from '@/components/event-photos/event-photos'

export const metadata = pageMetadata(
    'Eseményeink képekben',
    'A Gyáli Tulipán Óvoda ünnepei, projektjei és programjai hónapok szerint.'
)

const monthNames = [
    'január',
    'február',
    'március',
    'április',
    'május',
    'június',
    'július',
    'augusztus',
    'szeptember',
    'október',
    'november',
    'december',
]

/** "2026-06" → "2026. június", "2026-01-22" → "2026. január 22." */
function formatDate(date: string) {
    const [year, month, day] = date.split('-')
    return `${year}. ${monthNames[Number(month) - 1]}${day ? ` ${Number(day)}.` : ''}`
}

const months = new Map<string, GalleryEvent[]>()
for (const event of galleryEvents) {
    const month = event.date.slice(0, 7)
    months.set(month, [...(months.get(month) ?? []), event])
}

const hasPhotos = galleryEvents.some((event) => event.photos.length > 0)

export default function Page() {
    return (
        <ContentPage>
            <div className='mb-10 max-w-[760px] text-lg'>
                <p>Ünnepek, projektek és közös programok óvodánk életéből, a legfrissebbel kezdve.</p>
                {!hasPhotos && (
                    <p className='mt-4'>
                        A fényképek még nincsenek fent ezen az oldalon, most csak az események listája olvasható.
                    </p>
                )}
            </div>
            {[...months].map(([month, events]) => (
                <section
                    key={month}
                    className='grid gap-x-8 gap-y-3 border-t-2 border-mint py-7 @min-[640px]:grid-cols-[180px_minmax(0,1fr)]'
                >
                    <h2 className='text-[26px] leading-[1.2] text-brand'>{formatDate(month)}</h2>
                    <ul role='list' className='grid gap-4'>
                        {events.map((event) => (
                            <li key={event.title}>
                                <h3 className='text-xl leading-[1.35] text-brand-green'>{event.title}</h3>
                                {event.date.length > 7 && <p className='text-base text-muted'>{formatDate(event.date)}</p>}
                                {event.photos.length > 0 && <EventPhotos title={event.title} photos={event.photos} />}
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </ContentPage>
    )
}

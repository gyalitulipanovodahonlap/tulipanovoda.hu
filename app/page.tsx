import Link from 'next/link'
import NewsFeed from '@/components/news-feed/news-feed'
import DocumentList from '@/components/document-list/document-list'
import ActivityCards from '@/components/activity-cards/activity-cards'
import AwardBadges from '@/components/award-badges/award-badges'
import PhotoGrid from '@/components/photo-grid/photo-grid'
import { contact, facts, foundation, parentLinks, photos, seasons } from '@/data/home-data'

const section = 'px-[max(5vw,20px)] py-[clamp(48px,7vw,96px)]'
const inner = 'mx-auto max-w-[1240px]'
const heading = 'text-[clamp(32px,4.4vw,52px)] leading-[1.05] text-balance'

export default function Home() {
    return (
        <main id='tartalom'>
            <section id='fooldal' className='relative bg-[#d9efe6]'>
                <div className='flex flex-col gap-[clamp(12px,1.4vw,24px)] px-4 pt-4 pb-2 text-center min-[1101px]:absolute min-[1101px]:inset-x-[25%] min-[1101px]:top-[10%] min-[1101px]:bottom-[5%] min-[1101px]:p-0'>
                    <h1 className='text-[clamp(30px,3.2vw,50px)] leading-[1.1] text-balance text-brand'>
                        Köszöntünk minden kedves látogatót óvodánk honlapján
                    </h1>
                    <NewsFeed />
                </div>
                <div className='hero-art' role='img' aria-label='Rajzolt kert gombaházzal, tulipánokkal és madarakkal' />
            </section>

            <section id='szuloknek' className={`${section} bg-brand-yellow`}>
                <div className={`${inner} flex flex-wrap gap-x-16 gap-y-8`}>
                    <div className='min-w-0 flex-[1_1_300px]'>
                        <h2 className={heading}>Amit a szülők a leggyakrabban keresnek</h2>
                        <p className='mt-5 text-lg'>
                            Ha nem találja, amire szüksége van, hívja a titkárságot a{' '}
                            <a href={contact.phoneHref} className='font-bold underline'>
                                {contact.phone}
                            </a>{' '}
                            számon.
                        </p>
                    </div>
                    <div className='min-w-0 flex-[2_1_480px] max-[560px]:basis-full'>
                        <DocumentList items={parentLinks} />
                    </div>
                </div>
            </section>

            <section id='rolunk' className={`${section} bg-brand-green text-white`}>
                <div className={`${inner} flex flex-col gap-[clamp(36px,5vw,64px)]`}>
                    <div className='flex flex-wrap gap-x-16 gap-y-5'>
                        <h2 className={`${heading} min-w-0 flex-[1.4_1_340px] max-[560px]:basis-full`}>
                            A középpontban a gyermek és az óvodapedagógus áll
                        </h2>
                        <div className='min-w-0 flex-[1_1_400px] text-lg max-[560px]:basis-full'>
                            <p className='mb-3.5'>
                                Nevelési programunk a Komplex Prevenciós Óvodai Program adaptációja: a megelőzésre helyezzük a
                                hangsúlyt, és a családi nevelést egészítjük ki, segítjük.
                            </p>
                            <p>
                                Mindennapjainkban a játék, a mozgás és a kultúra átadása kap kiemelt szerepet. A gyerekek naponta
                                a szabadban, az udvaron is mozognak.
                            </p>
                        </div>
                    </div>
                    <div className='grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] items-end gap-x-6 gap-y-8'>
                        {facts.map((fact) => (
                            <div key={fact.value} className='flex flex-col items-center'>
                                <div className='relative w-full max-w-[220px]'>
                                    <svg aria-hidden='true' viewBox='0 0 220 220' className='block w-full' fill={fact.petal}>
                                        <path d='M110 4C146 30 160 70 150 120H70C60 70 74 30 110 4Z' opacity='.7' />
                                        <path d='M14 24C50 38 86 58 110 92C134 58 170 38 206 24C226 130 194 214 110 218C26 214 -6 130 14 24Z' />
                                    </svg>
                                    <div
                                        className='absolute inset-x-0 top-[46%] text-center text-[clamp(34px,4vw,52px)] leading-none font-extrabold'
                                        style={{ color: fact.text }}
                                    >
                                        {fact.value}
                                    </div>
                                </div>
                                <div className='w-3 bg-[#8fd06a]' style={{ height: fact.stem }} />
                                <p className='min-h-[4.1em] px-2 pt-3 text-center leading-[1.35] font-bold'>{fact.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id='szolgaltatasok' className={`${section} bg-mint`}>
                <div className={inner}>
                    <div className='mb-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-3'>
                        <h2 className={`${heading} text-brand`}>Térítésmentes foglalkozások</h2>
                        <p className='text-lg'>Ezekért a szülőknek nem kell külön fizetniük.</p>
                    </div>
                    <ActivityCards />
                </div>
            </section>

            <section id='programok' className='pt-[clamp(48px,7vw,96px)]'>
                <div className='px-[max(5vw,20px)] pb-9'>
                    <div className={`${inner} flex flex-wrap items-end gap-x-16 gap-y-4`}>
                        <h2 className={`${heading} min-w-0 flex-[1.4_1_340px] text-brand max-[560px]:basis-full`}>
                            Egy év a Tulipánban
                        </h2>
                        <p className='min-w-0 flex-[1_1_400px] text-lg max-[560px]:basis-full'>
                            Évente kétszer tartunk nyílt napot, a csoportok pedig közös kirándulásra is mennek a szülőkkel.
                        </p>
                    </div>
                </div>
                <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]'>
                    {seasons.map((season) => (
                        <div key={season.title} className={`${season.color} px-7 pt-8 pb-10`}>
                            <h3 className='mb-4 text-[34px] leading-none'>{season.title}</h3>
                            <ul className='flex flex-col gap-2.5 text-[19px] leading-[1.35]'>
                                {season.events.map((event) => (
                                    <li key={event}>{event}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section id='kepek' className={section}>
                <div className={inner}>
                    <div className='mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4'>
                        <h2 className={`${heading} text-brand`}>Óvodánk képekben</h2>
                        {/* Amíg csak egy kép van, a galéria sem mutat többet. */}
                        {photos.length > 1 && (
                            <Link
                                href='/galeria/'
                                className='inline-flex min-h-[52px] items-center justify-center rounded-[14px] bg-brand px-[26px] text-lg font-bold text-white hover:underline'
                            >
                                Összes kép
                            </Link>
                        )}
                    </div>
                    <PhotoGrid />
                </div>
            </section>

            <section id='cimek' className='px-[max(5vw,20px)] pb-[clamp(48px,7vw,96px)]'>
                <div className={inner}>
                    <h2 className={`${heading} text-brand`}>Megszerzett címeink</h2>
                    <div className='mt-7'>
                        <AwardBadges />
                    </div>
                </div>
            </section>

            <section id='egyszazalek' className='bg-brand-yellow px-[max(5vw,20px)] py-[clamp(32px,4vw,56px)]'>
                <div className={`${inner} flex flex-wrap items-center justify-between gap-x-12 gap-y-4`}>
                    <div className='min-w-0 flex-[1_1_380px] max-[560px]:basis-full'>
                        <h2 className={heading}>
                            Adója <span className='whitespace-nowrap'>1%-ával</span> is segíthet
                        </h2>
                        <p className='mt-3 text-lg'>{foundation.name}</p>
                    </div>
                    <p className='text-lg'>
                        Adószám
                        <strong className='block text-[clamp(32px,4vw,48px)] leading-[1.15] font-extrabold'>
                            {foundation.taxNumber}
                        </strong>
                    </p>
                </div>
            </section>
        </main>
    )
}

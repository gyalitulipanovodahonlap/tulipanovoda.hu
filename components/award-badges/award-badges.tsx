import { awards } from '@/data/home-data'

// Shared by the homepage and the matching inner page.
const awardGrid = 'grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-6'
const awardImage = 'block h-[130px] w-full object-contain'

// showNames: a név látható szövegként áll a jelvény alatt, ezért a kép alt szövege üres.
export default function AwardBadges({ showNames = false }: { showNames?: boolean }) {
    if (showNames)
        return (
            <ul role='list' className={`${awardGrid} gap-y-10`}>
                {awards.map(([image, title]) => (
                    <li key={image} className='text-center text-lg leading-snug font-bold text-balance'>
                        <img src={`/images/cimek/${image}.png`} alt='' loading='lazy' className={`${awardImage} mb-3`} />
                        {title}
                    </li>
                ))}
            </ul>
        )

    return (
        <div className={`${awardGrid} items-center`}>
            {awards.map(([image, title]) => (
                <img key={image} src={`/images/cimek/${image}.png`} alt={title} loading='lazy' className={awardImage} />
            ))}
        </div>
    )
}

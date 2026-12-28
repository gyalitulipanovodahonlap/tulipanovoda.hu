import { activities, type Activity } from '@/data/home-data'

// Shared by the homepage and the matching inner pages.
export default function ActivityCards({
    items = activities,
    basis = 'flex-[1_1_max(150px,22%)]',
}: {
    items?: Activity[]
    basis?: string
}) {
    return (
        <div className='flex flex-wrap gap-[clamp(12px,1.3vw,16px)]'>
            {items.map((activity) => (
                <div
                    key={activity.title}
                    className={`${activity.color} flex min-h-[clamp(170px,17vw,210px)] ${basis} flex-col justify-between gap-5 rounded-[20px] p-[clamp(16px,2vw,24px)]`}
                >
                    <svg
                        aria-hidden='true'
                        width='68'
                        height='68'
                        viewBox='0 0 72 72'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                    >
                        {activity.circles?.map(([cx, cy, r]) => (
                            <circle key={cx} cx={cx} cy={cy} r={r} />
                        ))}
                        {activity.paths.map((d) => (
                            <path key={d} d={d} />
                        ))}
                    </svg>
                    <div>
                        <h3 className='text-[clamp(20px,2vw,25px)] leading-[1.1]'>{activity.title}</h3>
                        {activity.note && <p className='mt-1.5 text-base leading-[1.35]'>{activity.note}</p>}
                    </div>
                </div>
            ))}
        </div>
    )
}

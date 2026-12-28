import { photos } from '@/data/home-data'

export default function PhotoGrid() {
    // A lone photo keeps its own proportions; several share a row of equal height.
    const single = photos.length === 1
    return (
        <div className='flex flex-wrap gap-4'>
            {photos.map((photo) => {
                const size = single
                    ? 'h-auto max-h-[560px] w-full'
                    : `h-[clamp(210px,28vw,360px)] min-w-0 ${photo.wide ? 'flex-[2_1_420px] max-[560px]:basis-full' : 'flex-[1_1_260px]'}`
                return (
                    <img
                        key={photo.image}
                        src={`/images/${photo.image}`}
                        alt={photo.alt}
                        loading='lazy'
                        className={`${size} rounded-[20px] object-cover`}
                    />
                )
            })}
        </div>
    )
}

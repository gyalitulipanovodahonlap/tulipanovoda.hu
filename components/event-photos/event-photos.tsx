'use client'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import X from 'lucide-react/icons/x'
import type { FeedPhoto } from '@/lib/gallery-feed'
import PhotoPager from './photo-pager'

const control =
    'grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-brand-green focus-visible:outline-white'

/** Thumbnails of one event in a row of pages; a click opens the large view. The native dialog handles Esc and returns the focus. */
export default function EventPhotos({ title, photos }: { title: string; photos: FeedPhoto[] }) {
    const dialog = useRef<HTMLDialogElement>(null)
    const [index, setIndex] = useState(0)
    const [open, setOpen] = useState(false)
    const [viewport, carousel] = useEmblaCarousel({ align: 'start', slidesToScroll: 'auto' })
    const [pages, setPages] = useState({ count: 0, selected: 0 })

    useEffect(() => {
        if (!carousel) return
        const update = () => setPages({ count: carousel.scrollSnapList().length, selected: carousel.selectedScrollSnap() })
        update()
        carousel.on('select', update).on('reInit', update)
        return () => {
            carousel.off('select', update).off('reInit', update)
        }
    }, [carousel])

    const photo = photos[index]
    const step = (by: number) => setIndex((current) => (current + by + photos.length) % photos.length)
    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
    }

    return (
        <>
            <div ref={viewport} className='-m-1 mt-3 overflow-hidden p-1'>
                <ul role='list' className='-ml-4 flex touch-pan-y touch-pinch-zoom'>
                    {photos.map((item, i) => (
                        <li
                            key={item.image}
                            className='min-w-0 shrink-0 grow-0 basis-full pl-4 @min-[480px]:basis-1/2 @min-[800px]:basis-1/3 @min-[1100px]:basis-1/4'
                        >
                            <button
                                type='button'
                                className='block w-full cursor-pointer overflow-hidden rounded-[14px] focus-visible:-outline-offset-3'
                                onClick={() => {
                                    setIndex(i)
                                    setOpen(true)
                                    dialog.current?.showModal()
                                }}
                            >
                                <img
                                    src={item.thumbnail}
                                    alt={item.alt}
                                    width={item.width}
                                    height={item.height}
                                    loading='lazy'
                                    draggable={false}
                                    className='aspect-[7/5] h-auto w-full bg-mint object-cover'
                                />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            {pages.count > 1 && (
                <PhotoPager
                    title={title}
                    count={pages.count}
                    selected={pages.selected}
                    onSelect={(page) => carousel?.scrollTo(page, window.matchMedia('(prefers-reduced-motion: reduce)').matches)}
                />
            )}
            <dialog
                ref={dialog}
                aria-label={`${title}, nagy kép`}
                onKeyDown={onKeyDown}
                onClose={() => setOpen(false)}
                className='m-0 h-dvh max-h-none w-full max-w-none flex-col gap-3 bg-ink p-4 text-white open:flex'
            >
                <div className='flex items-center justify-between gap-4'>
                    <p className='font-bold'>{title}</p>
                    <button type='button' className={control} aria-label='Bezárás' onClick={() => dialog.current?.close()}>
                        <X aria-hidden='true' />
                    </button>
                </div>
                {open && (
                    <img
                        key={index}
                        src={photo.image}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        className='min-h-0 w-full flex-1 object-contain'
                    />
                )}
                <div className='flex items-center justify-center gap-5'>
                    {photos.length > 1 && (
                        <button type='button' className={control} aria-label='Előző kép' onClick={() => step(-1)}>
                            <ChevronLeft aria-hidden='true' />
                        </button>
                    )}
                    <p aria-live='polite'>
                        {index + 1} / {photos.length}
                    </p>
                    {photos.length > 1 && (
                        <button type='button' className={control} aria-label='Következő kép' onClick={() => step(1)}>
                            <ChevronRight aria-hidden='true' />
                        </button>
                    )}
                </div>
            </dialog>
        </>
    )
}

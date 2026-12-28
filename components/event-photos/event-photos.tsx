'use client'
import { useRef, useState, type KeyboardEvent } from 'react'
import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import X from 'lucide-react/icons/x'
import type { GalleryPhoto } from '@/data/gallery-data'

const control =
    'grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-brand-green focus-visible:outline-white'

/** Thumbnails of one event; a click opens the large view. The native dialog handles Esc and returns the focus. */
export default function EventPhotos({ title, photos }: { title: string; photos: GalleryPhoto[] }) {
    const dialog = useRef<HTMLDialogElement>(null)
    const [index, setIndex] = useState(0)
    const photo = photos[index]
    const step = (by: number) => setIndex((current) => (current + by + photos.length) % photos.length)
    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
    }

    return (
        <>
            <ul role='list' className='mt-4 grid grid-cols-2 gap-3 @min-[560px]:grid-cols-3'>
                {photos.map((item, i) => (
                    <li key={i}>
                        <button
                            type='button'
                            className='block w-full cursor-pointer overflow-hidden rounded-[14px]'
                            onClick={() => {
                                setIndex(i)
                                dialog.current?.showModal()
                            }}
                        >
                            <img
                                src={`/images/${item.image}`}
                                alt={item.alt}
                                width={item.width}
                                height={item.height}
                                loading='lazy'
                                className='aspect-[4/3] h-auto w-full object-cover'
                            />
                        </button>
                    </li>
                ))}
            </ul>
            <dialog
                ref={dialog}
                aria-label={`${title}, nagy kép`}
                onKeyDown={onKeyDown}
                className='m-0 h-dvh max-h-none w-full max-w-none flex-col gap-3 bg-ink p-4 text-white open:flex'
            >
                <div className='flex items-center justify-between gap-4'>
                    <p className='font-bold'>{title}</p>
                    <button type='button' className={control} aria-label='Bezárás' onClick={() => dialog.current?.close()}>
                        <X aria-hidden='true' />
                    </button>
                </div>
                <img
                    key={index}
                    src={`/images/${photo.image}`}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading='lazy'
                    className='min-h-0 w-full flex-1 object-contain'
                />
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

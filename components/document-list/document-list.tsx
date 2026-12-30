import { linkLabel, type SiteDocument } from '@/data/documents-data'
import { contact } from '@/data/home-data'
import SiteLink from '@/components/ui/site-link'

const row = 'flex items-center justify-between gap-4 border-t-2 border-ink py-[18px]'

/** Documents marked `missing` in documents-data.ts are listed without a link, with a note on how to ask for them. */
export default function DocumentList({ items }: { items: SiteDocument[] }) {
    const [office, email] = contact.emails[0]
    return (
        <>
            <div className='border-b-2 border-ink'>
                {items.map((link) =>
                    link.missing ? (
                        <div key={link.href} className={row}>
                            <DocumentName {...link} />
                        </div>
                    ) : (
                        <SiteLink key={link.href} href={link.href} className={`group ${row}`}>
                            <DocumentName {...link} />
                            <span className='flex-none rounded-lg bg-ink px-3 py-1.5 text-sm font-bold text-white'>
                                {linkLabel(link.href)}
                            </span>
                        </SiteLink>
                    )
                )}
            </div>
            {items.some((link) => link.missing) && (
                <p className='mt-6 max-w-[760px] text-lg [&_a]:font-bold [&_a]:wrap-anywhere [&_a]:text-brand-green [&_a]:underline'>
                    Amelyik dokumentum itt még nem nyitható meg, azt jelenleg az óvodától lehet elkérni: telefonon a{' '}
                    <a href={contact.phoneHref}>{contact.phone}</a> számon, vagy e-mailben ({office}:{' '}
                    <a href={`mailto:${email}`}>{email}</a>).
                </p>
            )}
        </>
    )
}

function DocumentName({ title, note }: SiteDocument) {
    return (
        <span className='min-w-0'>
            <strong className='block text-[19px] leading-[1.3] group-hover:underline'>{title}</strong>
            <span className='text-base'>{note}</span>
        </span>
    )
}

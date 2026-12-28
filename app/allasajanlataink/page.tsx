import { contact } from '@/data/home-data'
import { jobs } from '@/data/jobs-data'
import ArticlePage from '@/components/content-page/article-page'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
    'Állásajánlataink',
    'Meghirdetett állások a Gyáli Tulipán Óvodában, és a titkárság elérhetősége érdeklődőknek.'
)

const [, officeEmail] = contact.emails[0]

export default function Page() {
    return (
        <ArticlePage>
            {jobs.length === 0 ? (
                <p>Jelenleg nincs meghirdetett állás a honlapunkon. Ha szívesen dolgozna nálunk, érdeklődjön a titkárságon:</p>
            ) : (
                <>
                    {jobs.map((job) => (
                        <section key={job.title} className='mb-12'>
                            <h2>{job.title}</h2>
                            <p>
                                <strong>Munkaidő:</strong> {job.hours}
                            </p>
                            <h3>Feltételek</h3>
                            <ul>
                                {job.requirements.map((requirement) => (
                                    <li key={requirement}>{requirement}</li>
                                ))}
                            </ul>
                            <h3>Jelentkezés</h3>
                            <p>
                                <strong>Határidő:</strong> {job.deadline}
                            </p>
                            <p>{job.howToApply}</p>
                            <p>
                                <strong>Kapcsolattartó:</strong> {job.contact}
                            </p>
                        </section>
                    ))}
                    <h2>Kérdése van?</h2>
                    <p>Érdeklődjön a titkárságon:</p>
                </>
            )}
            <ul>
                <li>
                    telefonon: <a href={contact.phoneHref}>{contact.phone}</a>
                </li>
                <li>
                    e-mailben: <a href={`mailto:${officeEmail}`}>{officeEmail}</a>
                </li>
            </ul>
        </ArticlePage>
    )
}

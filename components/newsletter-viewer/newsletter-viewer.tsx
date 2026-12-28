'use client'

import { useState } from 'react'
import { PDFViewer, type ViewerConfig } from '@embedpdf/viewer-react'
import type { Newsletter } from '@/data/newsletter-data'
import { viewerStrings } from './viewer-strings'

// Reading only: one issue at a time, without tabs, editing or opening other files.
const viewerConfig = {
    locale: 'hu',
    strings: { hu: viewerStrings },
    theme: { preference: 'light', accent: '#276e12' },
    readOnly: true,
    features: { attachments: false, comments: false, 'documents.open': false, 'documents.tabs': false, pages: false },
    plugins: { commands: { disabledCommands: ['history:undo', 'history:redo'] } },
} satisfies ViewerConfig

const issueName = ({ month, group }: Newsletter) => `${month} – ${group} csoport`

/** Shows one newsletter PDF, chosen by month. Issues without a `href` are listed but cannot be selected. */
export default function NewsletterViewer({ issues }: { issues: Newsletter[] }) {
    const [selectedMonth, setSelectedMonth] = useState(() => issues.find((issue) => issue.href)?.month)
    const selected = issues.find((issue) => issue.month === selectedMonth)
    if (!selected?.href) return null

    return (
        <>
            <div className='mb-4 flex flex-wrap items-end gap-3'>
                <label className='min-w-0 flex-[1_1_260px] font-bold'>
                    Válasszon hónapot
                    <select
                        value={selected.month}
                        onChange={(event) => setSelectedMonth(event.target.value)}
                        className='mt-1.5 block h-12 w-full rounded-lg border-2 border-ink bg-white px-3 text-[17px] font-normal focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink'
                    >
                        {issues.map((issue) => (
                            <option key={issue.month} value={issue.month} disabled={!issue.href}>
                                {issueName(issue)}
                                {!issue.href && ' (nem elérhető)'}
                            </option>
                        ))}
                    </select>
                </label>
                <a
                    href={selected.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex h-12 items-center rounded-lg bg-ink px-4 font-bold text-white hover:underline'
                >
                    Megnyitás (PDF)
                </a>
            </div>
            <section
                aria-label={`Tulipán Hírmondó, ${issueName(selected)}`}
                className='flex min-h-[420px] flex-1 flex-col overflow-hidden rounded-lg border-2 border-ink'
            >
                <PDFViewer {...viewerConfig} src={selected.href} style={{ flex: 1, minHeight: 0 }} />
            </section>
        </>
    )
}

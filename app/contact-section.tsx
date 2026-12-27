import { contact } from "./home-data";

export default function ContactSection() {
  return <section id="kapcsolat" className="contact-art">
    <div className="mx-auto max-w-[760px] rounded-[20px] bg-white p-[clamp(24px,3.4vw,44px)]">
      <h2 className="text-[clamp(32px,4.4vw,52px)] leading-[1.05] text-balance text-brand">Elérhetőségeink</h2>
      <div className="mt-4 mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <p className="text-[19px]">{contact.address}<br />{contact.hours}</p>
        <a href={contact.phoneHref} className="text-[clamp(34px,4vw,46px)] leading-[1.2] font-extrabold text-brand-green hover:underline">{contact.phone}</a>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-x-7 gap-y-3 border-t-2 border-mint pt-5">
        {contact.emails.map(([label, email]) => <div key={email}>
          <div className="text-base">{label}</div>
          <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center font-bold wrap-anywhere text-brand underline">{email}</a>
        </div>)}
      </div>
    </div>
  </section>;
}

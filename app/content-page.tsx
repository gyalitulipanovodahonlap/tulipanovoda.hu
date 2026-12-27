import type { ReactNode } from "react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import ContactSection from "./contact-section";

export const container = "mx-auto w-full max-w-[1240px] px-5 min-[801px]:px-[5vw] min-[1400px]:px-0";
export const articleStyles = "max-w-[760px] text-lg [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-[clamp(26px,3vw,36px)] [&_h2]:leading-[1.15] [&_h2]:text-balance [&_h2]:text-brand [&_h2:first-child]:mt-0 [&_h3]:mt-8 [&_h3]:mb-2.5 [&_h3]:text-[22px] [&_h3]:leading-[1.25] [&_h3]:text-brand-green [&_p]:mb-5 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_a]:font-bold [&_a]:wrap-anywhere [&_a]:text-brand-green [&_a]:underline";

export default function ContentPage({ title, children }: { title: string; children: ReactNode }) {
  return <>
    <SiteHeader />
    <main id="tartalom">
      <section className="bg-mint py-[clamp(32px,5vw,72px)]">
        <div className={container}>
          <nav className="mb-4 flex flex-wrap gap-2 text-base" aria-label="Morzsamenü"><a href="/" className="font-bold text-brand-green underline">Főoldal</a><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
          <h1 className="text-[clamp(34px,5vw,60px)] leading-[1.05] text-balance text-brand">{title}</h1>
        </div>
      </section>
      <div className={`${container} py-[clamp(36px,5vw,72px)]`}>{children}</div>
      <ContactSection />
    </main>
    <SiteFooter />
  </>;
}

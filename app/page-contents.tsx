import type { Metadata } from "next";
import type { ReactNode } from "react";
import ContentPage, { articleStyles } from "./content-page";

/** Browser title and description for an inner page. */
export function pageMetadata(title: string, description: string): Metadata {
  return { title: `${title} – Gyáli Tulipán Óvoda`, description };
}

/** Inner page made of plain text sections. */
export function ArticlePage({ title, children }: { title: string; children: ReactNode }) {
  return <ContentPage title={title}><div className={articleStyles}>{children}</div></ContentPage>;
}

/** Shown until the kindergarten supplies the text; see OLDALAK-ELLENORZOLISTA.md. */
export function ComingSoon({ topic }: { topic: string }) {
  return <p>{topic} hamarosan felkerül erre az oldalra. Addig kérjük, érdeklődjön a titkárságon telefonon vagy e-mailben, az alábbi elérhetőségeken.</p>;
}

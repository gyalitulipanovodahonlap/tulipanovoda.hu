import type { Metadata } from "next";

/** Browser title and description for an inner page. The layout's title template adds the kindergarten's name. */
export function pageMetadata(title: string, description: string): Metadata {
  return { title, description };
}

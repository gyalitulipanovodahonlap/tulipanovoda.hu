import type { ComponentProps } from "react";
import Link from "next/link";
import { isFile } from "@/data/documents-data";

/** For links from data that can point to a page or a file: the router cannot open a PDF or DOCX, so files stay plain links. */
export default function SiteLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return isFile(href) ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}

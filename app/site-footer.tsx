import Link from "next/link";
export default function SiteFooter() {
  return <footer className="bg-brand-green px-[max(5vw,20px)] py-9 text-center text-white">
    <p>© Gyáli Tulipán Óvoda - Minden jog fenntartva!</p>
    <p className="mt-1 text-[15px]">OM azonosító: 200771 · <Link className="underline underline-offset-4" href="/adatvedelmi-iranyelvek/">Adatvédelmi irányelvek</Link></p>
  </footer>;
}

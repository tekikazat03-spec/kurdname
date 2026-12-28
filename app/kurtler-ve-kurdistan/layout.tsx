import Link from "next/link";
import { name, root } from "./archive";

export default function KurdistanLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0d1511] text-[#ede6d6] [overflow-wrap:anywhere] selection:bg-[#e6c68c] selection:text-black print:bg-white print:text-black">
      <header className="border-b border-[#d8b474]/25">
        <nav aria-label="Arşiv" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-5 text-sm text-[#dfbf83] sm:px-10">
          <Link href="/" className="mr-auto font-serif text-xl font-bold tracking-[0.14em] text-[#f4ead8]">KURDNAME</Link>
          <Link href={root} className="hover:underline">{name}</Link>
          <Link href={root + "/kaynakca"} className="hover:underline">Kaynakça</Link>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-5 pb-20 sm:px-10">{children}</main>
    </div>
  );
}

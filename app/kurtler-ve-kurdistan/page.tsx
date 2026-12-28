import Link from "next/link";
import { bibliography, chapters, cuts, groups, minutes, name, number, root } from "./archive";

const intro = "Kürtler kimdir, ataları kimlerdi? Kurdistan adı hangi belgelerde geçer? Şanidar’dan Wan’a, Botan’dan Xorasan’a uzanan bir tarih ve coğrafya dosyası.";
export const metadata = {
  title: name, description: intro, alternates: { canonical: root },
  openGraph: { title: name, description: intro, url: root },
};

export default function Collection() {
  return (
    <>
      <header className="relative isolate my-7 overflow-hidden border border-[#d8b474]/30 px-6 py-10 sm:p-12 lg:py-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center" style={{backgroundImage: "linear-gradient(100deg, #0d1511 5%, rgba(13,21,17,.88) 50%, rgba(13,21,17,.56)), url('/kurdname-bg.png')"}} />
        <p className="text-xs tracking-[.18em] text-[#d8b474]">03 / KOLEKSİYON · {chapters.length} YAZI</p>
        <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-7xl">Kürtler ve <span className="text-[#e7c789]">Kurdistan</span></h1>
        <p className="my-6 max-w-xl font-serif text-xl leading-relaxed">{intro}</p>
        <Link className="inline-block bg-[#ddb978] px-5 py-3 text-sm font-semibold text-[#0d1511] hover:bg-[#f1d7a9]" href={root + "/" + chapters[0].slug}>İlk yazıyı oku →</Link>
      </header>
      <nav aria-label="Konular" className="flex flex-wrap gap-x-6 gap-y-3 pb-4 text-sm text-[#dfbf83]">
        {groups.map((g,i) => <a key={g} className="hover:underline" href={"#konu-"+i}>{g}</a>)}
      </nav>
      {groups.map((g,i) => (
        <section key={g} id={"konu-"+i} className="grid scroll-mt-5 gap-3 border-t border-[#d8b474]/30 py-7 md:grid-cols-[1fr_2fr]">
          <h2 className="font-serif text-3xl text-[#e3c38b]">{g}</h2>
          <div className="divide-y divide-[#d8b474]/15">
            {chapters.slice(cuts[i],cuts[i+1]).map((c,j) => (
              <Link href={root+"/"+c.slug} key={c.slug} className="group flex gap-4 py-5 first:pt-1 hover:bg-[#17231b]">
                <span className="pt-1 font-mono text-sm text-[#d8b474]">{number(cuts[i]+j+1)}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-2xl group-hover:text-[#efcc8d]">{c.title}</h3>
                  <p className="my-2 max-w-prose text-sm leading-6 text-[#c8c6b9]">{c.lead}</p>
                  <span className="text-xs text-[#d8b474]">{minutes(c)} dk okuma · {c.sections.length} alt başlık</span>
                </div>
                <span aria-hidden="true" className="text-xl text-[#d8b474]">↗</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <Link href={root+"/kaynakca"} className="block border-y border-[#d8b474]/30 py-7 font-serif text-3xl text-[#e3c38b] hover:underline">15 · {bibliography} →</Link>
    </>
  );
}

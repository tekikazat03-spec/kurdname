import Link from "next/link";
import { chapters, name, root } from "./archive";

const intro = "Kürtler kimdir, ataları kimlerdi? Kurdistan adı hangi belgelerde geçer? Şanidar’dan Wan’a, Botan’dan Xorasan’a uzanan bir tarih ve coğrafya dosyası.";
export const metadata = {
  title: name, description: intro, alternates: { canonical: root },
  openGraph: { title: name, description: intro, url: root },
};

export default function Collection() {
  return (
    <section className="py-8 sm:py-10">
      <h1 className="mb-3 font-serif text-[28px] leading-tight text-[#f4ead8] sm:text-[32px]">{name}</h1>
      <p className="mb-6 text-sm leading-6 text-[#c8c6b9]">Kürtlerin kökeni, dili ve yurdunun tarihi.</p>
      <ol className="divide-y divide-[#d8b474]/20 border-y border-[#d8b474]/20">
        {chapters.map((c,i) => (
          <li key={c.slug}>
            <Link href={root+"/"+c.slug} className="flex items-center gap-4 py-3.5 hover:text-[#e6c48b]">
              <span className="font-mono text-xs text-[#d8b474]">{String(i+1).padStart(2,"0")}</span>
              <span className="flex-1 text-[15px] leading-6 sm:text-base">{c.title}</span>
              <span aria-hidden="true" className="text-[#d8b474]">›</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

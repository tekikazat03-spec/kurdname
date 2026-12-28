import Link from "next/link";
import { notFound } from "next/navigation";
import { bibliography, chapters, citations, minutes, name, note, number, refs, root } from "../archive";

type Props = { params: Promise<{ slug: string }> };
const directory = [...chapters, { slug: "kaynakca", title: bibliography, lead: "Dersler, kitaplar, tarihî belgeler, haritalar ve müze kayıtları. Her kaynağın kullanıldığı yazılara buradan ulaşabilirsiniz." }];
export function generateStaticParams() {
  return directory.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const {slug} = await params;
  const item = directory.find(c => c.slug === slug);
  if (!item) notFound();
  const url = root+"/"+slug;
  return { title: item.title, description: item.lead, alternates: { canonical: url },
    openGraph: { type: "article", title: item.title, description: item.lead, url } };
}

function Source({code}: {code: string}) {
  const {title,url} = refs[code];
  return url ? <a className="underline decoration-[#d8b474]/50 underline-offset-4 hover:text-[#efcc8d]" href={url}>{title} ↗</a> : <span>{title}</span>;
}

function Directory() {
  return (
    <div className="mx-auto max-w-3xl py-12">
      <p className="text-xs tracking-widest text-[#dfbf83]">15 / {name}</p>
      <h1 className="my-5 font-serif text-4xl sm:text-5xl">{bibliography}</h1>
      <p className="mb-4 font-serif text-xl leading-8">{directory[directory.length-1].lead}</p>
      <p className="mb-10 text-sm leading-7 text-[#c8c6b9]">{note} İlk gruptaki çalışmalar, PAKURD Akademî dersleri kapsamında okunan metinlerdir. Diğer kaynaklarda bağlantılar yayına veya koleksiyon kaydına gider.</p>
      {["Dersler ve ek okumalar", "Belgeler, araştırmalar ve koleksiyonlar"].map((label,i) => (
        <section key={label}>
          <h2 className="my-6 font-serif text-3xl text-[#e3c38b]">{label}</h2>
          <ol>
            {Object.keys(refs).filter((_,j) => i === 0 ? j < 10 : j >= 10).map(code => (
              <li key={code} id={code} className="scroll-mt-6 border-t border-[#d8b474]/20 py-5 leading-7 target:bg-[#1d2c22]">
                <Source code={code}/>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#dfbf83]">
                  {chapters.filter(c => citations(c).includes(code)).map(c => (
                    <Link className="hover:underline" key={c.slug} href={root+"/"+c.slug+"#ref-"+code}>{c.title} →</Link>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <Link className="text-[#dfbf83]" href={root}>← Bütün yazılar</Link>
    </div>
  );
}

export default async function Essay({params}: Props) {
  const {slug} = await params;
  if (slug === "kaynakca") return <Directory/>;
  const i = chapters.findIndex(c => c.slug === slug);
  if (i < 0) notFound();
  const c = chapters[i];
  const keys = citations(c);
  const prev = directory[i-1], next = directory[i+1];
  return (
    <article id="bas" className="pt-9 sm:pt-16">
      <header className="mb-8 max-w-4xl">
        <Link href={root} className="text-sm text-[#dfbf83] hover:underline">← {name}</Link>
        <div className="mt-8 flex gap-4 text-xs tracking-wider text-[#d8b474]">
          <span>{number(i+1)} / {chapters.length}</span><span>{minutes(c)} dk okuma</span>
          <a href="#kaynaklar" className="underline">{keys.length} kaynak</a>
        </div>
        <h1 className="my-5 font-serif text-4xl leading-[1.12] sm:text-6xl">{c.title}</h1>
        <p className="max-w-3xl border-l-2 border-[#d8b474] pl-5 font-serif text-xl leading-relaxed text-[#e2cda8] sm:text-2xl">{c.lead}</p>
      </header>
      <div className="grid gap-8 border-t border-[#d8b474]/25 pt-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Yazının içindekiler" className="space-y-3 self-start text-sm leading-6 text-[#cfcbba] lg:sticky lg:top-8 print:hidden">
          <p className="text-xs tracking-widest text-[#d8b474]">BU YAZIDA</p>
          {c.sections.map((s,j) => <a className="block hover:underline" key={s.heading} href={"#bolum-"+j}>{s.heading}</a>)}
          <a className="block text-[#dfbf83]" href="#kaynaklar">Kaynaklar ↓</a>
        </nav>
        <div className="min-w-0 max-w-[44rem]">
          {c.sections.map((s,j) => (
            <section key={s.heading} id={"bolum-"+j} className="mb-12 scroll-mt-8">
              <h2 className="mb-5 font-serif text-3xl leading-tight text-[#f0d9ad] sm:text-4xl">{s.heading}</h2>
              {s.body.map((p,k) => <p className="mb-5 font-serif text-[1.17rem] leading-[1.85] sm:text-[1.3rem]" key={k}>{p}</p>)}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-xs leading-6 text-[#dcbc80]">
                <span>Kaynaklar</span>
                {s.refs.map(r => {
                  const [code, pages] = r.split(":");
                  return <a key={r} href={"#ref-"+code} title={refs[code].title} className="underline underline-offset-4">[{keys.indexOf(code)+1}]{pages && " s. "+pages}</a>;
                })}
              </div>
            </section>
          ))}
          <section id="kaynaklar" className="scroll-mt-8 border-t border-[#d8b474]/30 pt-8">
            <h2 className="font-serif text-3xl">Kaynaklar</h2>
            <p className="my-4 text-sm leading-6 text-[#c8c6b9]">{note}</p>
            <ol>
              {keys.map((code,k) => (
                <li className="flex scroll-mt-6 gap-3 border-b border-[#d8b474]/15 py-4 text-sm leading-6 target:bg-[#24352b]" key={code} id={"ref-"+code}>
                  <span className="text-[#dfbf83]">[{k+1}]</span>
                  <div><Source code={code}/>
                    {c.sections.map((s,j) => {
                      const r = s.refs.find(r => r.split(":")[0] === code);
                      if (!r) return null;
                      const pages = r.split(":")[1];
                      return <a className="mt-1 block text-xs leading-6 text-[#dfbf83] hover:underline" key={j} href={"#bolum-"+j}>↑ {s.heading}{pages && " · s. "+pages}</a>;
                    })}
                  </div>
                </li>
              ))}
            </ol>
            <div className="my-8 flex justify-between gap-4 text-sm text-[#dfbf83]">
              <Link href={root+"/kaynakca"}>Tüm kaynakça →</Link><a href="#bas">Başa dön ↑</a>
            </div>
          </section>
        </div>
      </div>
      <nav aria-label="Yazılar" className="mt-8 grid grid-cols-2 gap-6 border-t border-[#d8b474]/30 pt-8 font-serif text-lg text-[#dfbf83] sm:text-2xl">
        <Link href={prev ? root+"/"+prev.slug : root}>← {prev?.title ?? "Tüm yazılar"}</Link>
        <Link className="text-right" href={root+"/"+next.slug}>{next.title} →</Link>
      </nav>
    </article>
  );
}

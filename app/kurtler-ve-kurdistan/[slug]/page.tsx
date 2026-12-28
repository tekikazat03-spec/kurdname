import Link from "next/link";
import { notFound } from "next/navigation";
import { bibliography, chapters, name, note, refs, root } from "../archive";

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
    <section className="py-8">
      <Link href={root} className="text-sm text-[#dfbf83]">← {name}</Link>
      <h1 className="my-5 font-serif text-[28px] sm:text-[32px]">{bibliography}</h1>
      <p className="mb-5 text-sm leading-6 text-[#c8c6b9]">{note}</p>
      {["Dersler ve ek okumalar", "Diğer kaynaklar"].map((label,i) => (
        <details key={label} className="border-t border-[#d8b474]/25">
          <summary className="cursor-pointer py-4 text-base text-[#dfbf83]">{label}</summary>
          <ul className="divide-y divide-[#d8b474]/15">
            {Object.keys(refs).filter(code => Boolean(refs[code].url) === Boolean(i)).map(code => (
              <li key={code} id={code} className="py-3 text-sm leading-6">
                <Source code={code}/>
                <div className="mt-1 flex flex-wrap gap-x-4 text-xs leading-6 text-[#dfbf83]">
                  {chapters.filter(c => c.sections.some(s => s.refs.some(r => r.split(":")[0] === code))).map(c =>
                    <Link key={c.slug} href={root+"/"+c.slug} className="hover:underline">{c.title} →</Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}

export default async function Essay({params}: Props) {
  const {slug} = await params;
  if (slug === "kaynakca") return <Directory/>;
  const i = chapters.findIndex(c => c.slug === slug);
  if (i < 0) notFound();
  const c = chapters[i];
  const prev = chapters[i-1], next = chapters[i+1];
  return (
    <article className="pt-6 sm:pt-9">
      <Link href={root} className="text-sm text-[#dfbf83] hover:underline">← {name}</Link>
      <h1 className="mb-4 mt-5 font-serif text-[27px] leading-tight text-[#f4ead8] sm:text-[32px]">{c.title}</h1>
      <div className="font-serif text-[16px] leading-[1.75] sm:text-[17px]">
        <p className="text-[#dfcfb3]">{c.lead}</p>
        {c.sections.map((s,j) => (
          <section key={s.heading} id={"bolum-"+j} className="mt-7 scroll-mt-6">
            <h2 className="mb-3 text-[20px] font-semibold leading-snug text-[#ebd4ab] sm:text-[22px]">{s.heading}</h2>
            {s.body.map((p,k) => <p key={k} className="mb-4">{p}</p>)}
          </section>
        ))}
      </div>
      <details id="kaynaklar" className="my-7 border-y border-[#d8b474]/25 text-sm leading-6">
        <summary className="cursor-pointer py-4 text-[#dfbf83]">Yazının kaynakları</summary>
        <p className="mb-5 text-xs leading-5 text-[#c8c6b9]">{note}</p>
        {c.sections.map((s,j) => (
          <div key={s.heading} className="mb-5">
            <a className="text-[#dfbf83] hover:underline" href={"#bolum-"+j}>{s.heading}</a>
            <ul className="list-disc space-y-2 pl-5 pt-2">
              {s.refs.map(r => {
                const [code, pages] = r.split(":");
                return <li key={r}><Source code={code}/>{pages && " · s. "+pages}</li>;
              })}
            </ul>
          </div>
        ))}
      </details>
      <nav aria-label="Yazılar" className="flex justify-between gap-6 text-sm leading-6 text-[#dfbf83]">
        <Link href={prev ? root+"/"+prev.slug : root} className="hover:underline">← {prev?.title ?? "Tüm yazılar"}</Link>
        <Link href={next ? root+"/"+next.slug : root} className="text-right hover:underline">{next?.title ?? "Tüm yazılar"} →</Link>
      </nav>
    </article>
  );
}

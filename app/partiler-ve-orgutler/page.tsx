import type { Metadata } from "next";
import Link from "next/link";

import { asList, getParties, type Photo } from "@/lib/parties";

type OrganizationItem = { id: string; slug: string; name: string; shortBio?: string; startDate?: string; photos?: Photo[] };

async function getOrganizations(): Promise<OrganizationItem[]> {
  try {
    const response = await fetch("https://kurdname-7ba60-default-rtdb.firebaseio.com/organizations.json", { cache: "no-store" });
    if (!response.ok) return [];
    const data = await response.json();
    if (!data || typeof data !== "object") return [];
    return Object.entries(data).map(([id, value]) => ({ ...(value as Omit<OrganizationItem, "id">), id }));
  } catch (error) {
    console.error("Örgütler alınamadı:", error);
    return [];
  }
}

const title = "Partiler ve Örgütler";
const description = "Kurdistan tarihinde yer alan siyasi partilerin, örgütlerin ve cemiyetlerin kuruluşları, faaliyetleri ve tarihçeleri.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/partiler-ve-orgutler" },
  openGraph: { title, description, url: "/partiler-ve-orgutler" },
};

export default async function PoliticalArchive() {
  const [parties, organizations] = await Promise.all([getParties(), getOrganizations()]);
  const entries = [
    ...parties.map(item => ({ item, kind: "Parti", path: "/partiler/" })),
    ...organizations.map(item => ({ item, kind: "Örgüt", path: "/orgutler/" })),
  ].filter(({item}) => item.name && item.slug)
   .sort((a,b) => a.item.name.localeCompare(b.item.name, "tr"));

  return (
    <main className="min-h-screen bg-[#0d1511] text-[#eee8db]">
      <header className="border-b border-[#d8b474]/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-10">
          <Link href="/" className="font-serif text-xl font-bold tracking-[0.14em] text-[#f4ead8]">KURDNAME</Link>
          <Link href="/" className="text-sm text-[#d8b474]">← Ana sayfa</Link>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-10 sm:py-16">
        <p className="mb-4 text-xs tracking-[.2em] text-[#d8b474]">02 / KOLEKSİYON</p>
        <h1 className="font-serif text-4xl leading-tight text-[#f4ead8] sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl leading-7 text-[#c6c1b3]">{description}</p>
        <div className="mb-7 mt-10 flex items-center justify-between border-b border-[#d8b474]/25 pb-4">
          <h2 className="font-serif text-2xl">Arşiv kayıtları</h2>
          <span className="text-sm text-[#d8b474]">{entries.length} kayıt</span>
        </div>
        {!entries.length && <p>Şu anda gösterilecek kayıt bulunmuyor.</p>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(({item,kind,path}) => {
            const image = asList<Photo>(item.photos)[0]?.imageUrl;
            return (
              <Link key={path+item.id} href={path+encodeURIComponent(item.slug)}
                className="group flex min-w-0 flex-col border border-[#d8b474]/20 bg-[#17231b] p-6 transition hover:border-[#d8b474]/75 focus-visible:outline-[#d8b474]">
                <div className="mb-5 flex items-center justify-between gap-3 text-sm text-[#d8b474]">
                  <span>{kind}</span>
                  {item.startDate && <span>{item.startDate}</span>}
                </div>
                {image && <img src={image} loading="lazy" alt="" className="mb-5 h-40 w-full object-contain" />}
                <h3 className="font-serif text-2xl text-[#f3e8d1] [overflow-wrap:anywhere]">{item.name}</h3>
                {item.shortBio && <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#c6c1b3]">{item.shortBio}</p>}
                <div className="mt-auto pt-6">
                  <p className="border-t border-[#d8b474]/20 pt-4 text-sm text-[#d8b474]">Kaydı incele →</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

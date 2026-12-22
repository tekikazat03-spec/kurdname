import type { Metadata } from "next";
import { findImportedPerson, mergeImportedPerson } from "@/lib/imported-biographies";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const person = await getPerson(slug);

  if (!person) {
    return {
      title: "Kişi bulunamadı",
      robots: { index: false },
    };
  }

  const description =
    person.shortBio?.trim() ||
    `${person.name} hakkında biyografi, yaşamı ve eserleri. KURDNAME dijital arşivi.`;

  return {
    title: person.name,
    description: description.slice(0, 160),
    alternates: {
      canonical: `/kisiler/${encodeURIComponent(person.slug)}`,
    },
    openGraph: {
      title: `${person.name} | KURDNAME`,
      description: description.slice(0, 160),
      type: "article",
      url: `/kisiler/${encodeURIComponent(person.slug)}`,
    },
  };
}
import Link from "next/link";
import ArchiveMediaGallery from "@/components/ArchiveMediaGallery";
import PersonRecordings from "@/components/PersonRecordings";
import RelatedArchiveRecords from "@/components/RelatedArchiveRecords";
import ArchiveSource from "@/components/ArchiveSource";

type BiographySection = {
  title?: string;
  content?: string;
};

type Person = {
  id: string;
  name: string;
  author?: string;
  slug: string;
  birth?: string;
  death?: string;
  category?: string;
  tags?: string[];
  imageUrl?: string;
  imageCredit?: string;
  media?: Record<string, { kind: string; format: string; url: string; title: string; source?: string; sourceUrl?: string; date?: string }>;
  shortBio?: string;
  biography?: BiographySection[];
  sources?: string[];
};

async function getPerson(slug: string): Promise<Person | null> {
  try {
    const response = await fetch(
      "https://kurdname-7ba60-default-rtdb.firebaseio.com/people.json",
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return findImportedPerson(slug);
    }

    const data = await response.json();

    if (!data) {
      return findImportedPerson(slug);
    }

    const people = Object.values(data) as Person[];

    const requestedSlug = decodeURIComponent(slug);
    const person = people.find((item) => item.slug === requestedSlug)
      || (requestedSlug === "arjen-ari"
        ? people.find((item) => item.slug === "arjen-ar")
        : undefined);

    const merged = mergeImportedPerson(person || null, requestedSlug);
    return merged?.slug === "arjen-ar" ? { ...merged, slug: "arjen-ari" } : merged;
  } catch (error) {
    console.error("Kişi alınamadı:", error);
    return findImportedPerson(slug);
  }
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const person = await getPerson(slug);

  if (!person) {
    return (
      <main className="min-h-screen bg-[#0b0b0b] px-6 py-24 text-[#e8e3d8]">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center">
          <div className="text-7xl font-light text-white/20">404</div>

          <h1 className="mt-6 text-2xl font-light text-white">
            Kişi bulunamadı
          </h1>

          <Link
            href="/kisiler"
            className="mt-10 border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.25em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            ← Kişilere Dön
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-[#e8e3d8]">
      {/* HEADER */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <Link
            href="/kisiler"
            className="text-xs uppercase tracking-[0.25em] text-white/50 transition hover:text-white"
          >
            ← Kişiler
          </Link>

          <Link
            href="/"
            className="text-xl font-semibold tracking-[0.2em] text-white"
          >
            KURDNAME
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[420px_1fr] lg:px-10 lg:py-24">
          {/* FOTOĞRAF */}
          <div>
            {person.imageUrl ? (
              <img
                src={person.imageUrl}
                alt={person.name}
                className="w-full border border-white/10 object-cover"
              />
            ) : (
              <div className="flex aspect-[3/4] items-center justify-center border border-white/10 bg-white/[0.03] text-sm text-white/30">
                Fotoğraf yok
              </div>
            )}
            {person.imageCredit && (
              <p className="mt-3 text-xs leading-5 text-white/40">
                Görsel: {person.imageCredit}
              </p>
            )}
          </div>

          {/* BİLGİLER */}
          <div className="flex flex-col justify-center">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#a99f8b]">
              {person.category || "Kişi"}
            </div>

            <h1 className="mt-5 text-5xl font-light leading-tight tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              {person.name}
            </h1>

            {person.author && (
              <p className="mt-4 text-sm tracking-wide text-[#c9a66b]">Hazırlayan: {person.author}</p>
            )}

            {(person.birth || person.death) && (
              <div className="mt-6 text-lg tracking-[0.08em] text-[#bdb4a3]">
                {person.birth || "—"} — {person.death || "—"}
              </div>
            )}

            {person.tags && person.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {person.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/15 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-white/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {person.shortBio && (
              <p className="mt-10 max-w-2xl text-base leading-8 text-[#bcb5a8]">
                {person.shortBio}
              </p>
            )}
          </div>
        </div>
      </section>

      {(person.slug === "musa-anter" || findImportedPerson(person.slug)?.slug === "musa-anter") && (
        <section className="mx-auto max-w-5xl px-6 pt-12 lg:px-10 lg:pt-16" aria-label="Mûsa Anter arşiv videosu">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#a99f8b]">KURDNAME GÖRSEL ARŞİV</p>
          <h2 className="mt-4 text-3xl font-light text-white">Apê Mûsa — Halay görüntüleri</h2>
          <p className="mb-5 mt-3 text-sm leading-7 text-[#bcb5a8]">Mûsa Anter’in halay çektiği arşiv görüntüleri.</p>
          <div className="aspect-video overflow-hidden border border-white/15 bg-black">
            <iframe
              src="https://www.youtube-nocookie.com/embed/6Ip2dF7V-lw?rel=0"
              title="Apê Mûsa’nın halay görüntülerine büyük ilgi"
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-xs text-white/50">Kaynak: YouTube — Apê Mûsa’nın halay görüntülerine büyük ilgi.</p>
        </section>
      )}

      {(person.slug === "serif-pasa" || findImportedPerson(person.slug)?.slug === "serif-pasa") && (
        <section className="mx-auto max-w-5xl px-6 pt-12 lg:px-10 lg:pt-16" aria-label="Şerîf Paşa mini belgeseli">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#a99f8b]">KURDNAME GÖRSEL ARŞİV</p>
          <h2 className="mt-4 text-3xl font-light text-white">1919 — Paris'te Yalnız Bir Kürt: Şerîf Paşa</h2>
          <p className="mb-5 mt-3 text-sm leading-7 text-[#bcb5a8]">Şerîf Paşa’nın yaşamı ve Paris Barış Konferansı dönemindeki faaliyetleri üzerine mini belgesel.</p>
          <div className="aspect-video overflow-hidden border border-white/15 bg-black">
            <iframe
              src="https://www.youtube-nocookie.com/embed/L4LMPOFd7CI?rel=0"
              title="1919 - Paris'te Yalnız Bir Kürt: Şerif Paşa - Mini Belgesel"
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-xs text-white/50">Kaynak: YouTube — 1919 - Paris'te Yalnız Bir Kürt: Şerif Paşa - Mini Belgesel.</p>
        </section>
      )}

      {/* BİYOGRAFİ */}
      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mb-14">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#a99f8b]">
            KURDNAME ARŞİVİ
          </div>

          <h2 className="mt-4 text-3xl font-light text-white sm:text-4xl">
            Biyografi
          </h2>
        </div>

        {person.biography && person.biography.length > 0 ? (
          <div className="space-y-16">
            {person.biography.map((section, index) => (
              <article key={index}>
                {section.title && section.title.trim() !== "" && (
                  <h3 className="mb-5 text-2xl font-light text-white">
                    {section.title}
                  </h3>
                )}

                {section.content && (
                  <div className="whitespace-pre-line text-base leading-9 text-[#bcb5a8]">
                    {section.content}
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="text-white/40">
            Bu kişi için henüz biyografi eklenmemiş.
          </p>
        )}
      </section>

      {person.slug === "celadet-ali-bedirxan" && (
        <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-10">
          <h2 className="mb-4 text-2xl font-light text-white">Selim Temo — Çend Celadet Hene?</h2>
          <p className="mb-5 text-sm leading-7 text-[#bcb5a8]">
            Celadet Alî Bedirxan'ın yaşamı ve çok yönlü tarihsel kişiliği üzerine konuşma.
          </p>
          <div className="aspect-video overflow-hidden border border-white/10">
            <iframe
              src="https://www.youtube-nocookie.com/embed/LCeRXFgQHI0"
              title="Selim Temo — Çend Celadet Hene?"
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <a href="https://youtu.be/LCeRXFgQHI0" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-[#c9a66b] underline underline-offset-4">
            Konuşmayı YouTube'da aç ↗
          </a>
        </section>
      )}

      <PersonRecordings slug={findImportedPerson(person.slug)?.slug || findImportedPerson(person.name)?.slug || person.slug} />

      <RelatedArchiveRecords personName={person.name} />

      {/* KAYNAKLAR */}
      {person.sources && person.sources.length > 0 && (
        <section className="border-t border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#a99f8b]">
              KAYNAKLAR
            </div>

            <h2 className="mt-4 text-3xl font-light text-white">
              Kaynaklar
            </h2>

            <div className="mt-10 space-y-4">
              {person.sources.map((source, index) => (
                <ArchiveSource key={index} source={source} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8 lg:px-10">
          <div className="text-xs tracking-[0.2em] text-white/30">
            KURDNAME
          </div>

          <Link
            href="/kisiler"
            className="text-xs uppercase tracking-[0.2em] text-white/40 transition hover:text-white"
          >
            Kişilere Dön
          </Link>
        </div>
      </footer>
      <ArchiveMediaGallery collection="people" fallbackMedia={person.media} />
    </main>
  );
}

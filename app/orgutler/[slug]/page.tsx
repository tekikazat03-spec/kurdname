import Link from "next/link";
import type { Metadata } from "next";
import ArchiveMediaGallery from "@/components/ArchiveMediaGallery";
import ArchiveSource from "@/components/ArchiveSource";

type Organization = {
  id: string;
  slug: string;
  name: string;
  startDate?: string;
  endDate?: string;
  region?: string;
  shortBio?: string;
  people?: string[];
  photos?: {
    imageUrl: string;
    caption?: string;
    source?: string;
  }[];
  biography?: {
    title: string;
    content: string;
  }[];
  sources?: string[] | Record<string, string>;
};

async function getOrganization(slug: string): Promise<Organization | null> {
  try {
    const response = await fetch("https://kurdname-7ba60-default-rtdb.firebaseio.com/organizations.json", { cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || typeof data !== "object") return null;
    const entry = Object.entries(data).find(([, value]) => (value as Organization)?.slug === slug);
    return entry ? { ...(entry[1] as Organization), id: entry[0] } : null;
  } catch (error) {
    console.error("Örgüt alınamadı:", error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const organization = await getOrganization(decodeURIComponent(slug));
  if (!organization) return { title: "Örgüt bulunamadı", robots: { index: false } };
  const description = (organization.shortBio?.trim() || `${organization.name} kuruluşu, tarihçesi, faaliyetleri ve kaynakları. KURDNAME dijital arşivi.`).slice(0, 160);
  const url = `/orgutler/${encodeURIComponent(organization.slug)}`;
  return { title: organization.name, description, alternates: { canonical: url }, openGraph: { title: `${organization.name} | KURDNAME`, description, url, type: "article" } };
}

export default async function OrgutDetayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const organization = await getOrganization(decodeURIComponent(slug));

  if (!organization) {
    return (
      <main className="min-h-screen bg-[#0b0b0b] p-10 text-[#e8e3d8]">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-3xl font-semibold">
            Kayıt bulunamadı
          </h1>
        </div>
      </main>
    );
  }

  const sources = Object.values(organization.sources ?? {}).filter((source) => typeof source === "string" && source.trim());

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-[#e8e3d8]">
      <div className="mx-auto max-w-5xl px-6 py-16">

        <header className="border-b border-white/10 pb-10">
          <Link href="/partiler-ve-orgutler" className="mb-5 inline-block text-sm text-[#d6b875] hover:underline">← Partiler ve Örgütler</Link>

          <h1 className="text-4xl font-semibold md:text-6xl">
            {organization.name}
          </h1>

          <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/50">
            {organization.startDate && (
              <span>
                Kuruluş: {organization.startDate}
              </span>
            )}

            {organization.endDate && (
              <span>
                Son dönem: {organization.endDate}
              </span>
            )}

            {organization.region && (
              <span>
                {organization.region}
              </span>
            )}
          </div>
        </header>

        {organization.shortBio && (
          <section className="border-b border-white/10 py-10">
            <p className="max-w-4xl text-lg leading-8 text-white/70">
              {organization.shortBio}
            </p>
          </section>
        )}

        {organization.photos &&
          organization.photos.length > 0 && (
            <section className="py-12">
              <h2 className="mb-8 text-2xl font-medium">
                Fotoğraflar
              </h2>

              <div className="space-y-12">
                {organization.photos.map(
                  (photo, index) => (
                    <figure key={index}>
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                        <img
                          src={photo.imageUrl}
                          alt={
                            photo.caption ||
                            organization.name
                          }
                          className="max-h-[700px] w-full object-contain"
                        />
                      </div>

                      {photo.caption && (
                        <figcaption className="mt-3 text-sm text-white/60">
                          {photo.caption}
                        </figcaption>
                      )}

                      {photo.source && (
                        <p className="mt-1 text-xs text-white/35">
                          Kaynak: {photo.source}
                        </p>
                      )}
                    </figure>
                  )
                )}
              </div>
            </section>
          )}

        {organization.people &&
          organization.people.length > 0 && (
            <section className="border-t border-white/10 py-12">
              <h2 className="mb-6 text-2xl font-medium">
                Önemli Kişiler
              </h2>

              <div className="flex flex-wrap gap-2">
                {organization.people.map(
                  (person, index) => (
                    <span
                      key={index}
                      className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/60"
                    >
                      {person}
                    </span>
                  )
                )}
              </div>
            </section>
          )}

        {organization.biography &&
          organization.biography.length > 0 && (
            <section className="border-t border-white/10 py-12">
              <h2 className="mb-10 text-2xl font-medium">
                Tarihçe
              </h2>

              <div className="space-y-12">
                {organization.biography.map(
                  (section, index) => (
                    <article key={index}>
                      <h3 className="mb-4 text-xl font-medium">
                        {section.title}
                      </h3>

                      <p className="whitespace-pre-line leading-8 text-white/65">
                        {section.content}
                      </p>
                    </article>
                  )
                )}
              </div>
            </section>
          )}

        {sources.length > 0 && (
            <section className="border-t border-white/10 py-12">
              <h2 className="mb-6 text-2xl font-medium">
                Kaynaklar
              </h2>

              <ol className="space-y-3 pl-6">
                {sources.map(
                  (source, index) => (
                    <li
                      key={index}
                      className="list-decimal marker:text-sm marker:text-white/50"
                    >
                      <ArchiveSource source={source} />
                    </li>
                  )
                )}
              </ol>
            </section>
          )}

      </div>
      <ArchiveMediaGallery collection="organizations" />
    </main>
  );
}

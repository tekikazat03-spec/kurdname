import archiveRevisions from "@/data/biography-revisions-2026-12-22.json";

type Section = { title?: string; content?: string };
type Revision = {
  baselineHash: string;
  biography?: Section[];
  additions?: Array<{ after: string; title: string; content: string }>;
  replace?: Array<{ title: string; old: string; new: string }>;
  replaceText?: Array<[string, string]>;
  sources?: string[];
  replaceSources?: boolean;
  birth?: string;
  death?: string;
};

const revisions = archiveRevisions as unknown as Record<string, Revision>;
const normalize = (s?: string) => (s ?? "").trim().replace(/\s+/g, " ");

function biographyHash(sections: Section[]): string {
  const body = sections.flatMap((s) => [normalize(s.title), normalize(s.content)]).join("\x1f");
  let hash = 2166136261;
  for (let i = 0; i < body.length; i++) {
    hash = Math.imul(hash ^ body.charCodeAt(i), 16777619);
  }
  return (hash >>> 0).toString(16);
}

function key(slug: string): string {
  return slug === "arjen-ar" ? "arjen-ari" : slug;
}

export function hasBiographyRevision(slug?: string): boolean {
  return !!slug && Object.prototype.hasOwnProperty.call(revisions, key(slug));
}

/** Apply an archival revision only to the exact previously reviewed biography.
 *  The original record, images, attribution and media are never overwritten in Firebase.
 *  Any later administrator edit has a different hash and remains authoritative.
 */
export function applyBiographyRevision<T extends { slug: string; biography?: Section[]; sources?: string[] }>(person: T): T {
  if (key(person.slug) === "hesen-zirek") return person;
  const revision = Object.prototype.hasOwnProperty.call(revisions, key(person.slug)) ? revisions[key(person.slug)] : undefined;
  if (!revision || !Array.isArray(person.biography) ||
      biographyHash(person.biography) !== revision.baselineHash) return person;

  let biography = revision.biography ?? person.biography;
  if (revision.replace || revision.replaceText) {
    biography = biography.map((section) => {
      let content = section.content ?? "";
      for (const edit of revision.replace ?? []) {
        if (section.title === edit.title) content = content.replace(edit.old, edit.new);
      }
      for (const [old, next] of revision.replaceText ?? []) content = content.replace(old, next);
      return { ...section, content };
    });
  }
  if (revision.additions?.length) {
    biography = biography.flatMap((section) => [
      section,
      ...revision.additions!.filter((addition) => addition.after === section.title)
        .map(({title, content}) => ({title, content})),
    ]);
  }
  const sources = revision.replaceSources ? [] : [...(person.sources ?? [])];
  const seen = new Set(sources.map((source) => source.match(/https?:\/\/\S+/)?.[0] || source.trim()));
  for (const source of revision.sources ?? []) {
    const id = source.match(/https?:\/\/\S+/)?.[0] || source.trim();
    if (!seen.has(id)) {
      sources.push(source);
      seen.add(id);
    }
  }
  return { ...person, biography, sources,
    ...(revision.birth ? { birth: revision.birth } : {}),
    ...(revision.death ? { death: revision.death } : {}) };
}

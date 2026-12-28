import chapters from "@/data/kurdistan.json";
import sources from "@/data/kurdistan-sources.json";

export { chapters };
export const refs: Record<string, {title: string; url: string}> = sources;
export const root = "/kurtler-ve-kurdistan";
export const name = "Kürtler ve Kurdistan";
export const bibliography = "Kaynakça ve ileri okumalar";
export const note = "Sayfa numaraları PAKURD Akademî’nin 2026–2027 ders ve ek okuma dosyalarındaki sırayı izler. Kitabın kendi sayfa numarası ayrıca belirtilmiştir.";
export const groups = ["Kimlik ve köken", "Ülkenin adı ve sınırları", "Eski çağlar", "Dil ve inanç", "Coğrafya ve göç"];
export const cuts = [0, 3, 5, 9, 11, chapters.length];
export const number = (n: number) => String(n).padStart(2, "0");
export function minutes(c: typeof chapters[number]) {
  return Math.ceil([c.lead, ...c.sections.flatMap(s => s.body)].join(" ").split(/\s+/).length / 170);
}
export function citations(c: typeof chapters[number]) {
  return [...new Set(c.sections.flatMap(s => s.refs.map(r => r.split(":")[0])))];
}

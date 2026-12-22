import { getResourceTr } from "@/lib/resource-i18n";
import { getResourceVideo, matches } from "@/lib/resource-video";

/** El buscador mira el título y el resumen en los tres idiomas, la palabra del CTA y el gancho del reel. */
export function resourceMatches(r: { slug: string; title: string; summary: string }, query: string) {
  const v = getResourceVideo(r.slug);
  const tr = [getResourceTr(r.slug, "en"), getResourceTr(r.slug, "pt")].map((x) => (x ? `${x.title} ${x.summary}` : ""));
  return matches([r.title, r.summary, r.slug.replace(/-/g, " "), ...tr, ...(v?.palabras ?? []), v?.gancho ?? ""].join(" "), query);
}

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Datos del reel de cada recurso: la palabra del CTA («Comenta PALABRA») y el gancho del video.
 * Viven en `seed/recursos/video.json` ({ "<slug>": { "palabras": [...], "gancho": "..." } }) y se leen en tiempo de
 * ejecución, así no hace falta migrar la base. Sirven para que el buscador encuentre el recurso con la palabra que
 * la persona vio en Instagram o TikTok y para mostrar en la tarjeta la frase del video.
 */

export type ResourceVideo = { palabras: string[]; gancho?: string };

const file = path.resolve(process.cwd(), "seed/recursos/video.json");
let cache: Record<string, ResourceVideo> | null = null;

function all(): Record<string, ResourceVideo> {
  if (cache && process.env.NODE_ENV === "production") return cache;
  try {
    cache = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Record<string, ResourceVideo>) : {};
  } catch {
    cache = {};
  }
  return cache;
}

export function getResourceVideo(slug: string): ResourceVideo | null {
  const v = all()[slug];
  return v ? { palabras: v.palabras ?? [], gancho: v.gancho } : null;
}

/** Minúsculas y sin tildes, para comparar «Personaje», «personaje» y «PERSONAJE» igual. */
export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** ¿El texto contiene todas las palabras de la búsqueda? */
export function matches(haystack: string, query: string) {
  const h = normalize(haystack);
  return normalize(query)
    .split(" ")
    .filter(Boolean)
    .every((w) => h.includes(w));
}

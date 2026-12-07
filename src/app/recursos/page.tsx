import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { LangSwitch } from "@/components/lang-switch";
import { LevelBadge, LEVEL_LABEL } from "@/components/level-badge";
import { levelOf, LEVELS } from "@/lib/resource-constants";
import { EyeCount } from "@/components/eye-count";
import { viewCounts } from "@/lib/resource-views";
import { getViewer, listPublishedResources } from "@/lib/resources";
import { getResourceTr, LANGS, langOf, langQuery, UI } from "@/lib/resource-i18n";
import { abs, orgRef, siteUrl } from "@/lib/site";
import { getResourceVideo, matches } from "@/lib/resource-video";

type Props = { searchParams: Promise<{ lang?: string; nivel?: string; p?: string; q?: string }> };

/** Recursos por página de la lista. */
const PAGE_SIZE = 12;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const lang = langOf(sp.lang);
  const page = Math.max(1, Math.trunc(Number(sp.p)) || 1);
  return {
    title: { es: "Recursos gratuitos", en: "Free AI resources", pt: "Recursos gratuitos de IA" }[lang] + (page > 1 ? ` · ${page}` : ""),
    description: {
      es: "Guías, prompts y plantillas gratis para usar la inteligencia artificial y crear contenido, fotos y marca.",
      en: "Free guides, prompts and templates to use artificial intelligence to create content, photos and brand.",
      pt: "Guias, prompts e modelos grátis para usar inteligência artificial e criar conteúdo, fotos e marca.",
    }[lang],
    alternates: {
      canonical: `/recursos${page > 1 ? `?${new URLSearchParams({ ...(lang !== "es" ? { lang } : {}), p: String(page) })}` : langQuery(lang)}`,
      languages: { ...Object.fromEntries(LANGS.map((l) => [l, `/recursos${langQuery(l)}`])), "x-default": "/recursos" },
    },
  };
}

export default async function RecursosPage({ searchParams }: Props) {
  const sp = await searchParams;
  const lang = langOf(sp.lang);
  const nivel = (LEVELS as readonly string[]).includes(sp.nivel ?? "") ? levelOf(sp.nivel) : null;
  const t = UI[lang];
  const q = langQuery(lang);
  const pick = <T,>(o: { es: T; en: T; pt: T }) => o[lang];
  const viewer = await getViewer();
  const views = await viewCounts();
  const all = await listPublishedResources();
  const query = (sp.q ?? "").slice(0, 80).trim();
  // El buscador mira el título y el resumen en los tres idiomas, la palabra del CTA y el gancho del reel.
  const filtered = all.filter((r) => {
    if (nivel && r.level !== nivel) return false;
    if (!query) return true;
    const v = getResourceVideo(r.slug);
    const tr = [getResourceTr(r.slug, "en"), getResourceTr(r.slug, "pt")].map((x) => (x ? `${x.title} ${x.summary}` : ""));
    return matches([r.title, r.summary, r.slug.replace(/-/g, " "), ...tr, ...(v?.palabras ?? []), v?.gancho ?? ""].join(" "), query);
  });
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.trunc(Number(sp.p)) || 1));
  const resources = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((r) => {
    const tr = getResourceTr(r.slug, lang);
    const video = getResourceVideo(r.slug);
    return { ...(tr ? { ...r, title: tr.title, summary: tr.summary || r.summary } : r), video };
  });
  const pageHref = (n: number) => {
    const qs = [lang !== "es" ? `lang=${lang}` : "", nivel ? `nivel=${nivel}` : "", query ? `q=${encodeURIComponent(query)}` : "", n > 1 ? `p=${n}` : ""].filter(Boolean).join("&");
    return `/recursos${qs ? `?${qs}` : ""}#lista`;
  };

  const dateFmt = new Intl.DateTimeFormat({ es: "es-CO", en: "en-US", pt: "pt-BR" }[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "America/Bogota" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pick({ es: "Recursos gratuitos de IA", en: "Free AI resources", pt: "Recursos gratuitos de IA" }),
    url: `${siteUrl()}/recursos${q}`,
    inLanguage: lang,
    isPartOf: { "@id": `${siteUrl()}/#website` },
    publisher: orgRef(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: resources.map((r, i) => ({
        "@type": "ListItem",
        position: (page - 1) * PAGE_SIZE + i + 1,
        url: abs(`/recursos/${r.slug}${q}`),
        name: r.title,
      })),
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="mb-4 flex justify-end">
        <LangSwitch lang={lang} href="/recursos" langs={LANGS} />
      </div>
      {viewer.kind === "visitor" ? (
        <section className="mx-auto max-w-3xl pb-8 text-center">
          <p className="label mb-2">{pick({ es: "Recursos gratuitos", en: "Free resources", pt: "Recursos gratuitos" })}</p>
          <h1 className="display text-6xl sm:text-7xl">
            {pick({ es: "Guías y plantillas para usar IA en tu trabajo", en: "Guides and templates to use AI in your work", pt: "Guias e modelos para usar IA no seu trabalho" })}
            <span className="text-accent">.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ash">
            {pick({
              es: "Lee todas las guías gratis. Para descargar los archivos, crea tu cuenta y entra a la comunidad de AG Lab.",
              en: "Read every guide for free. To download the files, create your account and join the AG Lab community.",
              pt: "Leia todos os guias grátis. Para baixar os arquivos, crie sua conta e entre para a comunidade AG Lab.",
            })}
          </p>
          <Link href="/registro" className="btn btn-primary mt-6">
            {t.create}
          </Link>
        </section>
      ) : (
        <div className="mb-6">
          <h1 className="display text-5xl">
            {pick({ es: "Recursos", en: "Resources", pt: "Recursos" })}<span className="text-accent">.</span>
          </h1>
        </div>
      )}

      <form action="/recursos" method="get" role="search" className="mx-auto mb-6 max-w-2xl">
        {lang !== "es" && <input type="hidden" name="lang" value={lang} />}
        {nivel && <input type="hidden" name="nivel" value={nivel} />}
        <label htmlFor="buscar" className="sr-only">
          {pick({ es: "Buscar un recurso", en: "Search a resource", pt: "Buscar um recurso" })}
        </label>
        <div className="flex items-center gap-2 rounded-full border-2 border-hairline bg-paper p-1.5 pl-5 shadow-sm focus-within:border-accent">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ash" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="buscar"
            name="q"
            type="search"
            defaultValue={query}
            maxLength={80}
            autoComplete="off"
            placeholder={pick({
              es: "Palabra del video",
              en: "Word from the video",
              pt: "Palavra do vídeo",
            })}
            className="min-w-0 flex-1 bg-transparent py-2.5 text-base outline-none placeholder:text-hollow"
          />
          <button type="submit" className="btn btn-primary !py-2.5">
            {pick({ es: "Buscar", en: "Search", pt: "Buscar" })}
          </button>
        </div>
        {query && (
          <p className="mt-3 text-center text-sm text-ash">
            {pick({
              es: `${filtered.length} ${filtered.length === 1 ? "resultado" : "resultados"} para «${query}»`,
              en: `${filtered.length} ${filtered.length === 1 ? "result" : "results"} for “${query}”`,
              pt: `${filtered.length} ${filtered.length === 1 ? "resultado" : "resultados"} para «${query}»`,
            })}
            {" · "}
            <Link href={`/recursos${q}`} className="font-semibold text-accent hover:underline">
              {pick({ es: "Ver todos", en: "See all", pt: "Ver todos" })}
            </Link>
          </p>
        )}
      </form>

      <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
        <span className="label !text-ash">{pick({ es: "Nivel", en: "Level", pt: "Nível" })}</span>
        {[null, ...LEVELS].map((l) => {
          const href = `/recursos${[lang !== "es" ? `lang=${lang}` : "", l ? `nivel=${l}` : "", query ? `q=${encodeURIComponent(query)}` : ""].filter(Boolean).map((x, i) => (i ? "&" : "?") + x).join("")}`;
          return (
            <Link
              key={l ?? "all"}
              href={href}
              scroll={false}
              aria-current={nivel === l ? "true" : undefined}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                nivel === l ? "border-accent bg-accent text-white" : "border-hairline text-ash hover:text-ink"
              }`}
            >
              {l ? LEVEL_LABEL[lang][l] : pick({ es: "Todos", en: "All", pt: "Todos" })}
            </Link>
          );
        })}
      </div>

      {resources.length === 0 ? (
        <p className="card p-10 text-center text-sm text-ash">{query
            ? pick({ es: "No encontré ese recurso. Prueba con otra palabra o mira todos.", en: "No resource found. Try another word or see them all.", pt: "Não encontrei esse recurso. Tente outra palavra ou veja todos." })
            : pick({ es: "Pronto publicaremos los primeros recursos.", en: "The first resources are coming soon.", pt: "Em breve publicaremos os primeiros recursos." })}</p>
      ) : (
        <div id="lista" className="grid scroll-mt-32 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <Link
              key={r.id}
              href={`/recursos/${r.slug}${q}`}
              className="card group flex flex-col overflow-hidden transition hover:shadow-md"
            >
              <div className="aspect-[16/9] bg-accent-soft">
                {r.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.coverUrl} alt={r.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="display text-6xl text-accent">{r.title.slice(0, 1)}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                  <LevelBadge level={r.level} lang={lang} />
                  {r.video?.palabras[0] && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-bold tracking-wide text-accent">{r.video.palabras[0]}</span>
                  )}
                  <time dateTime={r.createdAt.toISOString()} className="ml-auto text-hollow">
                    {dateFmt.format(r.createdAt)}
                  </time>
                </div>
                {r.video?.gancho && lang === "es" && (
                  <p className="mb-1 line-clamp-2 text-sm text-ink/80 italic">«{r.video.gancho}»</p>
                )}
                <h2 className="text-lg leading-snug font-bold group-hover:text-accent">{r.title}</h2>
                <p className="mt-1 line-clamp-3 text-sm text-ash">{r.summary}</p>
                <div className="mt-auto flex items-center justify-between pt-3 text-xs">
                  <span className="font-semibold text-accent">{r.files > 0 ? t.filesForDownload(r.files) : t.guide}</span>
                  <EyeCount n={views.get(r.id) ?? 0} className="text-hollow" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav aria-label={pick({ es: "Páginas de recursos", en: "Resource pages", pt: "Páginas de recursos" })} className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {page > 1 && (
            <Link href={pageHref(page - 1)} rel="prev" className="btn btn-ghost !py-2">
              ← {pick({ es: "Anterior", en: "Previous", pt: "Anterior" })}
            </Link>
          )}
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={pageHref(n)}
              aria-current={n === page ? "page" : undefined}
              className={`flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-semibold ${
                n === page ? "border-accent bg-accent text-white" : "border-hairline text-ash hover:text-ink"
              }`}
            >
              {n}
            </Link>
          ))}
          {page < pages && (
            <Link href={pageHref(page + 1)} rel="next" className="btn btn-primary !py-2">
              {pick({ es: "Siguiente", en: "Next", pt: "Próxima" })} →
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

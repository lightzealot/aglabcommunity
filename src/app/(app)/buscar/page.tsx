import { and, desc, eq, or, sql, type AnyColumn } from "drizzle-orm";
import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { EmptyState } from "@/components/mobi";
import { PostCard } from "@/components/post-card";
import { db, schema } from "@/db";
import { listCourses } from "@/lib/courses";
import { queryPosts } from "@/lib/feed";
import { resourceMatches } from "@/lib/resource-search";
import { matches } from "@/lib/resource-video";
import { listPublishedResources } from "@/lib/resources";
import { requireMember } from "@/lib/session";

export const metadata = { title: "Buscar" };

/** Cuántos resultados se ven de cada tipo. */
const MAX = 6;

/** "automatización" y "automatizacion" encuentran lo mismo. */
const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const contains = (column: AnyColumn, like: string) =>
  sql`translate(lower(${column}), 'áàâãäéèêëíìîïóòôõöúùûüñç', 'aaaaaeeeeiiiiooooouuuunc') like ${like}`;

type Hit = { href: string; title: string; text: string; image: string | null };

export default async function BuscarPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { user: me } = await requireMember();
  const { q: raw } = await searchParams;
  const q = (raw ?? "").trim().slice(0, 80);

  // Se escapan % y _ para que el texto se busque literalmente.
  const like = `%${plain(q).replace(/[\\%_]/g, "\\$&")}%`;
  const [posts, people, allResources, allCourses, allNews] = q
    ? await Promise.all([
        queryPosts({
          me: me.id,
          where: or(contains(schema.post.title, like), contains(schema.post.body, like)),
          limit: 20,
        }),
        db
          .select({ id: schema.user.id, name: schema.user.name, image: schema.user.image, bio: schema.user.bio, points: schema.user.points })
          .from(schema.user)
          .where(and(eq(schema.user.status, "approved"), contains(schema.user.name, like)))
          .limit(10),
        listPublishedResources(),
        listCourses(me),
        db
          .select({ day: schema.news.day, title: schema.news.title, summary: schema.news.summary, imageUrl: schema.news.imageUrl })
          .from(schema.news)
          .orderBy(desc(schema.news.day)),
      ])
    : [[], [], [], [], []];

  const resources = allResources.filter((r) => resourceMatches(r, q));
  const courses = allCourses.filter((c) => matches(`${c.title} ${c.description}`, q));
  const news = allNews.filter((n) => matches(`${n.title} ${n.summary}`, q));
  const nothing = posts.length + people.length + resources.length + courses.length + news.length === 0;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="display text-4xl">
        {q ? <>Resultados para “{q}”</> : "Buscar"}
        <span className="text-accent">.</span>
      </h1>

      {!q && (
        <p className="mt-3 text-sm text-ash">
          Escribe en la barra de arriba para buscar cursos, recursos, noticias, publicaciones y miembros.
        </p>
      )}

      {q && nothing && (
        <div className="mt-6">
          <EmptyState pose="pensando">No encontré nada con ese texto. Prueba con otra palabra, más corta.</EmptyState>
        </div>
      )}

      <Hits
        title="Cursos"
        total={courses.length}
        items={courses.map((c) => ({ href: `/classroom/${c.id}`, title: c.title, text: c.description, image: c.coverUrl }))}
      />
      <Hits
        title="Recursos"
        total={resources.length}
        moreHref={`/recursos?q=${encodeURIComponent(q)}`}
        items={resources.map((r) => ({ href: `/recursos/${r.slug}`, title: r.title, text: r.summary, image: r.coverUrl }))}
      />
      <Hits
        title="Noticias"
        total={news.length}
        items={news.map((n) => ({ href: `/noticias/${n.day}`, title: n.title, text: n.summary, image: n.imageUrl }))}
      />

      {people.length > 0 && (
        <section className="mt-6">
          <h2 className="label mb-2">Miembros</h2>
          <div className="card divide-y divide-hairline">
            {people.map((p) => (
              <Link key={p.id} href={`/u/${p.id}`} className="flex items-center gap-3 p-3 hover:bg-veil">
                <Avatar name={p.name} image={p.image} points={p.points} size={40} />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{p.name}</span>
                  {p.bio && <span className="block truncate text-xs text-ash">{p.bio}</span>}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="mt-6">
          <h2 className="label mb-2">Publicaciones</h2>
          <div className="space-y-4">
            {posts.map((p) => (
              <PostCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Hits({ title, total, items, moreHref }: { title: string; total: number; items: Hit[]; moreHref?: string }) {
  if (total === 0) return null;
  return (
    <section className="mt-6">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h2 className="label">
          {title} ({total})
        </h2>
        {moreHref && total > MAX && (
          <Link href={moreHref} className="text-sm font-semibold text-accent">
            Ver los {total}
          </Link>
        )}
      </div>
      <div className="card divide-y divide-hairline overflow-hidden">
        {(moreHref ? items.slice(0, MAX) : items.slice(0, 20)).map((h) => (
          <Link key={h.href} href={h.href} className="flex items-center gap-3 p-3 hover:bg-veil">
            <span className="aspect-[16/9] w-24 shrink-0 overflow-hidden rounded-md bg-accent-soft">
              {h.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={h.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              )}
            </span>
            <span className="min-w-0">
              <span className="line-clamp-2 text-sm font-semibold">{h.title}</span>
              {h.text && <span className="block truncate text-xs text-ash">{h.text}</span>}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

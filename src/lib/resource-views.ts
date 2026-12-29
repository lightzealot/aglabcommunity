import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { and, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { dateKey } from "@/lib/streak";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|curl|wget|python|headless|lighthouse/i;

/** Quién está mirando: el miembro, o una huella anónima. Los robots devuelven null. */
async function viewerOf(memberId?: string) {
  const h = await headers();
  const ua = h.get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return null;
  if (memberId) return { viewer: memberId, kind: "member" };
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "";
  const salt = process.env.BETTER_AUTH_SECRET ?? "views";
  return { viewer: createHash("sha256").update(`${salt}|${ip}|${ua}`).digest("hex").slice(0, 24), kind: "visitor" };
}

/** Cuenta una visita por persona y día (los robots y las recargas no suman). */
export async function recordResourceView(resourceId: string, memberId?: string) {
  try {
    const who = await viewerOf(memberId);
    if (who) await db.insert(schema.resourceView).values({ resourceId, ...who, day: dateKey() }).onConflictDoNothing();
  } catch (e) {
    console.error("[views] no se pudo registrar", e);
  }
}

export async function recordNewsView(newsId: string, memberId?: string) {
  try {
    const who = await viewerOf(memberId);
    if (who) await db.insert(schema.newsView).values({ newsId, ...who, day: dateKey() }).onConflictDoNothing();
  } catch (e) {
    console.error("[views] no se pudo registrar", e);
  }
}

/** Personas distintas que han visto cada noticia. */
export async function newsViewCounts() {
  const rows = await db
    .select({ newsId: schema.newsView.newsId, people: sql<number>`count(distinct ${schema.newsView.viewer})::int` })
    .from(schema.newsView)
    .groupBy(schema.newsView.newsId);
  return new Map(rows.map((r) => [r.newsId, r.people]));
}

/** Para el administrador: nombres de los miembros que la vieron y cuántos visitantes sin cuenta. */
export async function newsViewers(newsId: string) {
  const members = await db
    .selectDistinct({ id: schema.user.id, name: schema.user.name })
    .from(schema.newsView)
    .innerJoin(schema.user, eq(schema.user.id, schema.newsView.viewer))
    .where(eq(schema.newsView.newsId, newsId))
    .orderBy(schema.user.name);
  const [{ visitors }] = await db
    .select({ visitors: sql<number>`count(distinct ${schema.newsView.viewer})::int` })
    .from(schema.newsView)
    .where(and(eq(schema.newsView.newsId, newsId), eq(schema.newsView.kind, "visitor")));
  return { members, visitors };
}

/** Personas distintas que han visto cada recurso. */
export async function viewCounts() {
  const rows = await db
    .select({
      resourceId: schema.resourceView.resourceId,
      people: sql<number>`count(distinct ${schema.resourceView.viewer})::int`,
    })
    .from(schema.resourceView)
    .groupBy(schema.resourceView.resourceId);
  return new Map(rows.map((r) => [r.resourceId, r.people]));
}

export async function viewStats() {
  const rows = await db.execute<{ id: string; total: number; members: number; today: number; week: number }>(sql`
    select resource_id as id,
      count(distinct viewer)::int as total,
      count(distinct viewer) filter (where kind = 'member')::int as members,
      count(*) filter (where day = ${dateKey()})::int as today,
      count(*) filter (where day >= ${dateKey(new Date(Date.now() - 6 * 86_400_000))})::int as week
    from resource_view group by resource_id
  `);
  return new Map(rows.rows.map((r) => [r.id, r]));
}

export const fmtViews = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(n));

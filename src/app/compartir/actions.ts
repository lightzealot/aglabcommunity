"use server";

import { and, eq, gte, like, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { sendCommunityMessage } from "@/app/(app)/chat/actions";
import { db, schema } from "@/db";
import { getNewsByDay } from "@/lib/news";
import { award } from "@/lib/points";
import { getResourceBySlug } from "@/lib/resources";
import { requireMember } from "@/lib/session";
import { siteUrl } from "@/lib/site";

const input = z.object({
  kind: z.enum(["recurso", "noticia"]),
  key: z.string().min(1).max(120),
  where: z.enum(["inicio", "chat"]),
  comment: z.string().trim().max(500, "El comentario es muy largo (máx. 500)."),
});

export type ShareResult = { error?: string; ok?: boolean; href?: string };

/** Comparte un recurso o una noticia dentro de la comunidad. El título y el enlace salen de la base, no del navegador. */
export async function shareToCommunity(raw: z.input<typeof input>): Promise<ShareResult> {
  const { user } = await requireMember();
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { kind, key, where, comment } = parsed.data;

  let title: string;
  let image: string | null;
  let path: string;
  if (kind === "recurso") {
    const r = await getResourceBySlug(key);
    if (!r) return { error: "Ese recurso ya no está disponible." };
    ({ title, coverUrl: image } = r);
    path = `/recursos/${r.slug}`;
  } else {
    const n = /^\d{4}-\d{2}-\d{2}$/.test(key) ? await getNewsByDay(key) : null;
    if (!n) return { error: "Esa noticia ya no está disponible." };
    title = n.title;
    image = n.imageUrl || null;
    path = `/noticias/${n.day}`;
  }
  const url = `${siteUrl()}${path}`;

  if (where === "chat") {
    // Un recurso se cita con #slug para que salga como enlace con su título.
    const link = kind === "recurso" ? `#${key}` : `📰 ${title}\n${url}`;
    const fd = new FormData();
    fd.set("channel", "general");
    fd.set("body", [comment, link].filter(Boolean).join("\n").slice(0, 1000));
    const res = await sendCommunityMessage(fd);
    return res.error ? { error: res.error } : { ok: true, href: "/chat" };
  }

  // Evita que la misma persona publique lo mismo dos veces en un día.
  const [dup] = await db
    .select({ id: schema.post.id })
    .from(schema.post)
    .where(and(eq(schema.post.authorId, user.id), like(schema.post.body, `%${url}`), gte(schema.post.createdAt, sql`now() - interval '1 day'`)));
  if (dup) return { error: "Ya lo compartiste hoy en el inicio." };

  await db.transaction(async (tx) => {
    const [created] = await tx
      .insert(schema.post)
      .values({
        authorId: user.id,
        boardId: "general",
        title: title.slice(0, 120),
        body: [comment || (kind === "recurso" ? "Les comparto este recurso:" : "Les comparto esta noticia:"), url].join("\n\n"),
        imageUrl: image,
      })
      .returning({ id: schema.post.id });
    await award(tx, user.id, "post", created.id);
  });
  revalidatePath("/", "layout");
  return { ok: true, href: "/" };
}

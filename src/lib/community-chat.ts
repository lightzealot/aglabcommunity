import { and, asc, desc, eq, gt, isNotNull, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { db, schema } from "@/db";
import { CHANNELS, type CommunityMsg, type OnlinePerson, type RoomData } from "@/lib/chat-channels";
import { onlineSince } from "@/lib/community";

const { communityMessage: m, communityChatSeen: seen, user } = schema;

const original = alias(schema.communityMessage, "original");
const originalAuthor = alias(schema.user, "original_author");

const columns = {
  replyId: original.id,
  replyAuthorId: original.authorId,
  replyName: originalAuthor.name,
  replyBody: original.body,
  replyImage: original.imageUrl,
  replyAudio: original.audioUrl,
  id: m.id,
  authorId: m.authorId,
  body: m.body,
  imageUrl: m.imageUrl,
  audioUrl: m.audioUrl,
  pinnedAt: m.pinnedAt,
  createdAt: m.createdAt,
  name: user.name,
  image: user.image,
  role: user.role,
};

type Row = {
  id: string;
  authorId: string;
  body: string;
  imageUrl: string | null;
  audioUrl: string | null;
  pinnedAt: Date | null;
  createdAt: Date;
  replyId: string | null;
  replyAuthorId: string | null;
  replyName: string | null;
  replyBody: string | null;
  replyImage: string | null;
  replyAudio: string | null;
  name: string;
  image: string | null;
  role: "admin" | "member";
};

const toMsg = (r: Row): CommunityMsg => ({
  id: r.id,
  authorId: r.authorId,
  name: r.name,
  image: r.image,
  admin: r.role === "admin",
  body: r.body,
  imageUrl: r.imageUrl,
  audioUrl: r.audioUrl,
  pinned: !!r.pinnedAt,
  at: r.createdAt.toISOString(),
  reply: r.replyId
    ? { id: r.replyId, authorId: r.replyAuthorId!, name: r.replyName ?? "", text: r.replyBody?.slice(0, 140) || (r.replyAudio ? "🎤 Mensaje de voz" : r.replyImage ? "📷 Imagen" : "") }
    : null,
});

/** Mensajes con su autor y, si responden a otro, el original. */
const selectMessages = () =>
  db
    .select(columns)
    .from(m)
    .innerJoin(user, eq(user.id, m.authorId))
    .leftJoin(original, eq(original.id, m.replyToId))
    .leftJoin(originalAuthor, eq(originalAuthor.id, original.authorId));

/** Los últimos mensajes de un canal, del más antiguo al más nuevo. */
export async function listCommunityMessages(channel: string, limit = 60) {
  const rows = await selectMessages()
    .where(eq(m.channel, channel))
    .orderBy(desc(m.createdAt))
    .limit(limit + 1);
  return { hasMore: rows.length > limit, messages: rows.slice(0, limit).reverse().map(toMsg) };
}

async function pinnedMessage(channel: string) {
  const [r] = await selectMessages()
    .where(and(eq(m.channel, channel), isNotNull(m.pinnedAt)))
    .orderBy(desc(m.pinnedAt))
    .limit(1);
  return r ? toMsg(r) : null;
}

/**
 * Sin leer por canal (los míos no cuentan). Quien nunca abrió un canal solo ve como nuevos los de los
 * últimos 3 días, para no arrancar con un contador enorme.
 */
export async function unreadByChannel(userId: string): Promise<Record<string, number>> {
  const rows = await db
    .select({ channel: m.channel, n: sql<number>`count(*)::int` })
    .from(m)
    .leftJoin(seen, and(eq(seen.channel, m.channel), eq(seen.userId, userId)))
    .where(
      and(
        sql`${m.authorId} <> ${userId}`,
        sql`${m.createdAt} > coalesce(${seen.lastReadAt}, now() - interval '3 days')`,
      ),
    )
    .groupBy(m.channel);
  const known = new Set(CHANNELS.map((c) => c.id));
  return Object.fromEntries(rows.filter((r) => known.has(r.channel)).map((r) => [r.channel, r.n]));
}

export const totalUnread = (u: Record<string, number>) => Object.values(u).reduce((a, b) => a + b, 0);

export async function lastReadAt(userId: string, channel: string) {
  const [r] = await db
    .select({ at: seen.lastReadAt })
    .from(seen)
    .where(and(eq(seen.userId, userId), eq(seen.channel, channel)));
  return r?.at.toISOString() ?? null;
}

export async function onlinePeople(): Promise<OnlinePerson[]> {
  const rows = await db
    .select({ id: user.id, name: user.name, image: user.image, role: user.role })
    .from(user)
    .where(and(eq(user.status, "approved"), gt(user.lastSeenAt, onlineSince())))
    .orderBy(asc(user.name))
    .limit(60);
  return rows.map((r) => ({ id: r.id, name: r.name, image: r.image, admin: r.role === "admin" }));
}

export async function roomData(userId: string, channel: string, limit = 60): Promise<RoomData> {
  const [list, pinned, unread, online] = await Promise.all([
    listCommunityMessages(channel, limit),
    pinnedMessage(channel),
    unreadByChannel(userId),
    onlinePeople(),
  ]);
  return { ...list, pinned, unread, online };
}

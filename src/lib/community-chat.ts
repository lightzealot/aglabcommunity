import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";

const { communityMessage: m, user } = schema;

export type CommunityMsg = {
  id: string;
  authorId: string;
  name: string;
  image: string | null;
  admin: boolean;
  body: string;
  at: string;
};

/** Los últimos mensajes del chat grupal, del más antiguo al más nuevo. */
export async function listCommunityMessages(limit = 150): Promise<CommunityMsg[]> {
  const rows = await db
    .select({ id: m.id, authorId: m.authorId, body: m.body, createdAt: m.createdAt, name: user.name, image: user.image, role: user.role })
    .from(m)
    .innerJoin(user, eq(user.id, m.authorId))
    .orderBy(desc(m.createdAt))
    .limit(limit);
  return rows.reverse().map((r) => ({
    id: r.id,
    authorId: r.authorId,
    name: r.name,
    image: r.image,
    admin: r.role === "admin",
    body: r.body,
    at: r.createdAt.toISOString(),
  }));
}

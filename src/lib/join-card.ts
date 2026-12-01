import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";

/**
 * Tarjeta de nuevo miembro en el feed: es el hilo de presentación (kind "intro"), uno por persona.
 * Nace al registrarse con el texto vacío; si la persona escribe algo, se completa la misma tarjeta.
 */
export async function ensureJoinCard(userId: string, status: "published" | "pending") {
  const [existing] = await db
    .select({ id: schema.post.id })
    .from(schema.post)
    .where(and(eq(schema.post.authorId, userId), eq(schema.post.kind, "intro")));
  if (existing) return;
  await db.insert(schema.post).values({ authorId: userId, boardId: "general", kind: "intro", status, body: "" });
}

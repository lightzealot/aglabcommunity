import { and, asc, eq } from "drizzle-orm";
import { db, schema } from "@/db";

/** A quién llegan las respuestas a un aviso: el administrador más antiguo. null si quien mira es esa persona. */
export async function replyRecipient(viewerId: string) {
  const [admin] = await db
    .select({ id: schema.user.id, name: schema.user.name })
    .from(schema.user)
    .where(and(eq(schema.user.role, "admin"), eq(schema.user.status, "approved")))
    .orderBy(asc(schema.user.createdAt))
    .limit(1);
  return admin && admin.id !== viewerId ? admin : null;
}

"use server";

import { and, eq, gte, sql } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { requireMember } from "@/lib/session";

export type RoomState = { error?: string; ok?: boolean; n?: number };

const bodySchema = z.string().trim().min(1, "Escribe un mensaje.").max(1000, "Máximo 1000 caracteres.");

export async function sendCommunityMessage(prev: RoomState, formData: FormData): Promise<RoomState> {
  const { user } = await requireMember();
  const parsed = bodySchema.safeParse(formData.get("body"));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  // Freno anti-spam: máximo 5 mensajes cada 30 segundos por persona.
  const [{ n }] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(schema.communityMessage)
    .where(
      and(
        eq(schema.communityMessage.authorId, user.id),
        gte(schema.communityMessage.createdAt, sql`now() - interval '30 seconds'`),
      ),
    );
  if (n >= 5) return { error: "Vas muy rápido. Espera unos segundos." };

  await db.insert(schema.communityMessage).values({ authorId: user.id, body: parsed.data });
  return { ok: true, n: (prev.n ?? 0) + 1 };
}

/** Borra un mensaje propio (o cualquiera si eres admin). */
export async function deleteCommunityMessage(id: string) {
  const { user } = await requireMember();
  if (!z.uuid().safeParse(id).success) return;
  await db
    .delete(schema.communityMessage)
    .where(
      user.role === "admin"
        ? eq(schema.communityMessage.id, id)
        : and(eq(schema.communityMessage.id, id), eq(schema.communityMessage.authorId, user.id)),
    );
}

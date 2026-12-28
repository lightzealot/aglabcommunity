"use server";

import { and, eq, gte, sql } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/db";
import { channelOf, CHANNELS } from "@/lib/chat-channels";
import { notify } from "@/lib/notify";
import { requireMember } from "@/lib/session";
import { saveAudio, saveImage } from "@/lib/uploads";

export type RoomState = { error?: string; ok?: boolean };

const channelSchema = z.enum(CHANNELS.map((c) => c.id) as [string, ...string[]]);

export async function sendCommunityMessage(formData: FormData): Promise<RoomState> {
  const { user } = await requireMember();
  const channel = channelSchema.safeParse(formData.get("channel"));
  if (!channel.success) return { error: "Ese canal no existe." };
  if (channelOf(channel.data).locked && user.role !== "admin") return { error: "En este canal solo publica el equipo." };

  const body = String(formData.get("body") ?? "").trim();
  if (body.length > 1000) return { error: "Máximo 1000 caracteres." };
  const file = formData.get("image");
  const hasImage = file instanceof File && file.size > 0;
  const audio = formData.get("audio");
  const hasAudio = audio instanceof File && audio.size > 0;
  if (hasAudio && user.role !== "admin") return { error: "Solo el equipo puede enviar audios." };
  if (!body && !hasImage && !hasAudio) return { error: "Escribe un mensaje." };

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

  let imageUrl: string | null = null;
  if (hasImage) {
    try {
      imageUrl = await saveImage(file);
    } catch (e) {
      return { error: e instanceof Error ? e.message : "No pudimos subir la imagen." };
    }
  }

  let audioUrl: string | null = null;
  if (hasAudio) {
    try {
      audioUrl = await saveAudio(audio);
    } catch (e) {
      return { error: e instanceof Error ? e.message : "No pudimos subir el audio." };
    }
  }

  // La respuesta solo puede citar un mensaje de este mismo canal.
  const replyTo = z.uuid().safeParse(formData.get("replyTo"));
  const [original] = replyTo.success
    ? await db
        .select({ id: schema.communityMessage.id, authorId: schema.communityMessage.authorId })
        .from(schema.communityMessage)
        .where(and(eq(schema.communityMessage.id, replyTo.data), eq(schema.communityMessage.channel, channel.data)))
    : [];

  await db.insert(schema.communityMessage).values({ authorId: user.id, channel: channel.data, body, imageUrl, audioUrl, replyToId: original?.id ?? null });

  if (original && original.authorId !== user.id) {
    await notify(original.authorId, {
      type: "chat_reply",
      title: `${user.name} te respondió en el chat`,
      body: body.slice(0, 200) || (audioUrl ? "🎤 Mensaje de voz" : "📷 Imagen"),
      href: `/chat?canal=${channel.data}`,
    });
  }
  return { ok: true };
}

/** Marca un canal como leído hasta ahora. */
export async function markChannelRead(channel: string) {
  const { user } = await requireMember();
  if (!channelSchema.safeParse(channel).success) return;
  await db
    .insert(schema.communityChatSeen)
    .values({ userId: user.id, channel, lastReadAt: sql`now()` })
    .onConflictDoUpdate({
      target: [schema.communityChatSeen.userId, schema.communityChatSeen.channel],
      set: { lastReadAt: sql`now()` },
    });
}

/** Fija o desfija un mensaje (solo admin). */
export async function togglePinCommunityMessage(id: string) {
  const { user } = await requireMember();
  if (user.role !== "admin" || !z.uuid().safeParse(id).success) return;
  await db
    .update(schema.communityMessage)
    .set({ pinnedAt: sql`case when ${schema.communityMessage.pinnedAt} is null then now() else null end` })
    .where(eq(schema.communityMessage.id, id));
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

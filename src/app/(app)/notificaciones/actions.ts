"use server";

import { isOn } from "@/lib/outgoing";
import { and, eq, isNull } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { UUID_RE } from "@/lib/courses";
import { replyRecipient } from "@/lib/reply-recipient";
import { requireMember } from "@/lib/session";
import { sendTelegram } from "@/lib/telegram";

/** Archiva en silencio lo que ya se vio (sin recargar la página que se está leyendo). */
export async function archiveSeen() {
  const { user } = await requireMember();
  await db
    .update(schema.notification)
    .set({ readAt: new Date() })
    .where(and(eq(schema.notification.userId, user.id), isNull(schema.notification.readAt)));
}

export async function markAllRead() {
  const { user } = await requireMember();
  await db
    .update(schema.notification)
    .set({ readAt: new Date() })
    .where(and(eq(schema.notification.userId, user.id), isNull(schema.notification.readAt)));
  revalidatePath("/", "layout");
}

export type ReplyState = { ok?: boolean; error?: string; body?: string };

/** Responde a un aviso: llega al administrador como mensaje privado, citando el título, y le avisa por Telegram. */
export async function replyToNotice(_prev: ReplyState, formData: FormData): Promise<ReplyState> {
  const { user } = await requireMember();
  const id = String(formData.get("id") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (!body) return { error: "Escribe tu respuesta." };
  if (body.length > 1500) return { error: "Máximo 1500 caracteres.", body };
  const [n] = UUID_RE.test(id)
    ? await db
        .select({ title: schema.notification.title })
        .from(schema.notification)
        .where(and(eq(schema.notification.id, id), eq(schema.notification.userId, user.id)))
    : [];
  const admin = await replyRecipient(user.id);
  if (!n || !admin) return { error: "No se pudo enviar.", body };

  await db.insert(schema.chatMessage).values({ senderId: user.id, recipientId: admin.id, body: `Sobre «${n.title}»:\n${body}` });
  revalidatePath("/mensajes");
  const link = `${process.env.BETTER_AUTH_URL ?? ""}/mensajes/${user.id}`;
  if (await isOn("telegram_reply")) await sendTelegram(`💬 ${user.name} respondió a «${n.title}»:\n\n${body}\n\nResponder: ${link}`);
  return { ok: true };
}

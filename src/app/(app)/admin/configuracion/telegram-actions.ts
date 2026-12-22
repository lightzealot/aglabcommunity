"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { getSetting, setSetting } from "@/lib/settings";
import { sendTelegram, telegramCall } from "@/lib/telegram";

const back = (state: string): never => redirect(`/admin/configuracion?telegram=${state}#telegram`);

/** Genera un código y abre el bot: así solo se vincula el chat de quien tiene ese código. */
export async function connectTelegram() {
  await requireAdmin();
  const me = await telegramCall<{ username: string }>("getMe");
  if (!me.ok) back("token");
  else {
    const code = randomBytes(8).toString("hex");
    await setSetting("telegram_code", code);
    await setSetting("telegram_bot", me.result.username);
    back("abrir");
  }
}

export async function verifyTelegram() {
  await requireAdmin();
  const code = await getSetting("telegram_code");
  if (!code) back("abrir");
  const updates = await telegramCall<{ message?: { text?: string; chat: { id: number; type: string } } }[]>("getUpdates", { limit: 100, offset: -100 });
  if (!updates.ok) back(updates.code === 409 ? "webhook" : "token");
  else {
    const found = updates.result.find((u) => u.message?.chat.type === "private" && u.message.text === `/start ${code}`);
    if (!found?.message) back("sinmensaje");
    else {
      await setSetting("telegram_chat_id", String(found.message.chat.id));
      await setSetting("telegram_code", null);
      await sendTelegram("✅ Listo. Aquí te avisaré cuando alguien de AG Lab cumpla el embudo.");
      back("conectado");
    }
  }
}

export async function testTelegram() {
  await requireAdmin();
  back((await sendTelegram("🔔 Prueba de AG Lab: los avisos funcionan.")) ? "prueba" : "fallo");
}

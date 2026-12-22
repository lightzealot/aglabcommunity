import { getSetting } from "@/lib/settings";

/** Avisos al Telegram del administrador. El token se pone en las variables del servidor. */
export const telegramToken = () => process.env.TELEGRAM_BOT_TOKEN?.trim() || process.env.TELEGRAM_TOKEN?.trim() || "";

export const telegramChatId = async () => process.env.TELEGRAM_CHAT_ID?.trim() || (await getSetting("telegram_chat_id"));

/** Llama a la API del bot. Nunca se registra la URL: lleva el token. */
export async function telegramCall<T>(method: string, body: object = {}): Promise<{ ok: true; result: T } | { ok: false; code: number }> {
  const token = telegramToken();
  if (!token) return { ok: false, code: 0 };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { ok: boolean; result: T };
    return data.ok ? { ok: true, result: data.result } : { ok: false, code: res.status };
  } catch {
    return { ok: false, code: -1 };
  }
}

/** Envía un mensaje de texto plano al administrador. false = no configurado o falló. */
export async function sendTelegram(text: string) {
  const chatId = await telegramChatId();
  if (!chatId) return false;
  const res = await telegramCall("sendMessage", { chat_id: chatId, text: text.slice(0, 4000) });
  if (!res.ok && res.code !== 0) console.error("[telegram] envío falló", res.code);
  return res.ok;
}

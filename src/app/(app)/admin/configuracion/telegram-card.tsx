import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db, schema } from "@/db";
import { needLabel } from "@/lib/lead-needs";
import { getSetting } from "@/lib/settings";
import { telegramChatId, telegramToken } from "@/lib/telegram";
import { connectTelegram, testTelegram, verifyTelegram } from "./telegram-actions";

const NOTES: Record<string, string> = {
  token: "Telegram rechazó el token. Revisa la variable TELEGRAM_BOT_TOKEN en EasyPanel.",
  webhook: "Ese bot ya lo usa otro sistema (tiene un webhook). Crea un bot nuevo o pon TELEGRAM_CHAT_ID en EasyPanel.",
  sinmensaje: "Todavía no veo tu mensaje. Abre el bot, toca Iniciar y vuelve a pulsar Verificar.",
  conectado: "Conectado. Te acabo de enviar un mensaje.",
  prueba: "Mensaje de prueba enviado.",
  fallo: "No se pudo enviar el mensaje.",
};

export async function TelegramCard({ state }: { state?: string }) {
  const hasToken = !!telegramToken();
  const [chatId, code, bot] = await Promise.all([telegramChatId(), getSetting("telegram_code"), getSetting("telegram_bot")]);
  const leads = await db
    .select({ userId: schema.lead.userId, name: schema.user.name, need: schema.lead.need, comment: schema.lead.comment, createdAt: schema.lead.createdAt })
    .from(schema.lead)
    .innerJoin(schema.user, eq(schema.user.id, schema.lead.userId))
    .orderBy(desc(schema.lead.createdAt))
    .limit(50);

  return (
    <section id="telegram" className="card mt-4 p-5">
      <h2 className="text-lg font-semibold">Avisos a tu Telegram</h2>
      <p className="mt-1 text-sm text-ash">
        {!hasToken
          ? "Falta el token: agrega la variable TELEGRAM_BOT_TOKEN en EasyPanel y vuelve a desplegar."
          : chatId
            ? "Conectado: te llega un mensaje cuando alguien cumple el embudo."
            : "El token está puesto. Falta vincular tu chat."}
      </p>
      {state && NOTES[state] && <p className="mt-3 rounded bg-veil p-3 text-sm">{NOTES[state]}</p>}

      {hasToken && (
        <div className="mt-4 flex flex-wrap gap-2">
          {chatId ? (
            <form action={testTelegram}>
              <button className="btn btn-ghost">Enviar prueba</button>
            </form>
          ) : (
            <>
              {code && bot ? (
                <>
                  <a href={`https://t.me/${bot}?start=${code}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    1. Abrir el bot y tocar Iniciar
                  </a>
                  <form action={verifyTelegram}>
                    <button className="btn btn-ghost">2. Verificar</button>
                  </form>
                </>
              ) : (
                <form action={connectTelegram}>
                  <button className="btn btn-primary">Conectar Telegram</button>
                </form>
              )}
            </>
          )}
        </div>
      )}

      <h3 className="label mt-6 mb-2">Personas interesadas ({leads.length})</h3>
      {leads.length === 0 ? (
        <p className="text-sm text-hollow">Nadie todavía.</p>
      ) : (
        <ul className="divide-y divide-hairline">
          {leads.map((l) => (
            <li key={l.userId} className="flex flex-wrap items-center gap-2 py-2.5 text-sm">
              <div className="min-w-0 flex-1">
                <Link href={`/u/${l.userId}`} className="font-semibold hover:text-accent">
                  {l.name}
                </Link>
                <span className="text-ash"> · {needLabel(l.need)}</span>
                {l.comment && <p className="break-words text-ash">{l.comment}</p>}
              </div>
              <Link href={`/mensajes/${l.userId}`} className="btn btn-ghost !py-1.5">
                Responder
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

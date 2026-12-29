import { getSetting } from "@/lib/settings";

/**
 * Todo lo que la comunidad manda sola y se puede apagar desde Configuración.
 * Sin ajuste guardado (o si falla la lectura) está encendido.
 */
export const OUTGOING = [
  { key: "admin_new_member", group: "Te llegan a ti", channel: "Correo", label: "Nuevo miembro o solicitud", help: "Cada vez que alguien se registra." },
  { key: "telegram_lead", group: "Te llegan a ti", channel: "Telegram", label: "Alguien cumplió el embudo", help: "Los que queden pendientes te llegan al volver a encenderlo." },
  { key: "telegram_reply", group: "Te llegan a ti", channel: "Telegram", label: "Respuesta a un aviso", help: "Cuando un miembro responde a una notificación." },
  { key: "approval", group: "Les llegan a los miembros", channel: "Correo", label: "Solicitud aprobada", help: "Si lo apagas, solo se enteran al volver a entrar." },
  { key: "event_reminder", group: "Les llegan a los miembros", channel: "Correo", label: "Recordatorio de evento", help: "Una hora antes, a quienes confirmaron. La campanita sigue." },
  { key: "weekly_digest", group: "Les llegan a los miembros", channel: "Correo", label: "Resumen semanal", help: "Los lunes a las 8:00, con las noticias de la semana." },
  { key: "course_email", group: "Les llegan a los miembros", channel: "Correo", label: "Curso nuevo", help: "Cuando se anuncia un curso. La campanita sigue." },
  { key: "funnel_email", group: "Les llegan a los miembros", channel: "Correo", label: "Seguimiento automático", help: "Si no han empezado un curso o ya terminaron uno. La campanita sigue." },
  { key: "welcome_replies", group: "Dentro de la comunidad", channel: "Comentario", label: "Respuesta de bienvenida", help: "Comenta a tu nombre en la tarjeta de cada nuevo. Al encenderlo responde también los de los últimos 7 días." },
] as const;

export type OutgoingKey = (typeof OUTGOING)[number]["key"];

export const settingKey = (key: OutgoingKey) => `send:${key}`;
export const ADMIN_NOTIFY_EMAILS = "admin_notify_emails";

export async function isOn(key: OutgoingKey) {
  return (await getSetting(settingKey(key))) !== "false";
}

/** A qué correos llegan los avisos para el administrador: los guardados o, si no hay, ADMIN_EMAIL. */
export async function adminRecipients(fallback: string[]) {
  const saved = (await getSetting(ADMIN_NOTIFY_EMAILS))?.split(",").filter(Boolean);
  return saved?.length ? saved : fallback;
}

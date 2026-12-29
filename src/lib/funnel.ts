import { isOn } from "@/lib/outgoing";
import { and, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { emailMember } from "@/lib/announce";
import { needLabel } from "@/lib/lead-needs";
import { notify } from "@/lib/notify";
import { sendTelegram, telegramChatId, telegramToken } from "@/lib/telegram";

/** Embudo: empezar → terminar un curso → contar qué quiere mejorar en su empresa. */

// Solo cuenta lo que pase desde esta fecha: a quienes ya estaban no les llega nada de golpe.
const FROM = "2026-12-22 17:00:00";
const PER_RUN = 10;

export const FUNNEL_MESSAGES = {
  start: {
    title: (name: string) => `${name}, tu primer paso en AG Lab`,
    body: "Si aún no has empezado, te recomiendo «IA desde cero»: es gratis y te lleva paso a paso hasta tu primera conversación con la IA.",
    href: "/cursos/ia-desde-cero",
  },
  done: {
    title: (name: string) => `${name}, ¡terminaste el curso! 🎉`,
    body: "Ahora llévalo a tu empresa. Si tu equipo pierde tiempo en tareas repetitivas, cuéntame cuál es y vemos por dónde empezar.",
    href: "/trabajemos",
  },
};

type Member = { id: string; name: string; email: string; wants: boolean };

async function deliver(step: keyof typeof FUNNEL_MESSAGES, m: Member) {
  const claimed = await db.insert(schema.jobLog).values({ key: `funnel:${step}:${m.id}` }).onConflictDoNothing().returning();
  if (!claimed.length) return 0;
  const msg = FUNNEL_MESSAGES[step];
  const title = msg.title(m.name.trim().split(/\s+/)[0]);
  await notify(m.id, { type: "announcement", title, body: msg.body, href: msg.href });
  if (m.wants && (await isOn("funnel_email"))) await emailMember(m.email, title, msg.body, msg.href);
  return 1;
}

const member = sql`u.status = 'approved' and u.role <> 'admin'
  and not exists (select 1 from lead l where l.user_id = u.id)`;

async function nudges() {
  let sent = 0;
  // Entró hace 2 días (máximo 14) y no ha completado ninguna lección.
  const idle = await db.execute<Member>(sql`
    select u.id, u.name, u.email, u.email_notifications as wants from "user" u
    where ${member}
      and u.created_at >= ${FROM}::timestamp
      and u.created_at <= now() - interval '2 days'
      and u.created_at >= now() - interval '14 days'
      and not exists (select 1 from lesson_progress p where p.user_id = u.id)
      and not exists (select 1 from job_log j where j.key = 'funnel:start:' || u.id)
      and exists (select 1 from course c where c.slug = 'ia-desde-cero' and c.published)
    limit ${PER_RUN}`);
  for (const m of idle.rows) sent += await deliver("start", m);

  // Terminó un curso completo (la última lección, desde la fecha de arranque).
  const finished = await db.execute<Member>(sql`
    select u.id, u.name, u.email, u.email_notifications as wants from "user" u
    where ${member}
      and not exists (select 1 from job_log j where j.key = 'funnel:done:' || u.id)
      and exists (
        select 1 from course c
        join course_module m on m.course_id = c.id
        join lesson le on le.module_id = m.id
        left join lesson_progress p on p.lesson_id = le.id and p.user_id = u.id
        where c.published
        group by c.id
        having count(p.lesson_id) = count(*) and max(p.completed_at) >= ${FROM}::timestamp
      )
    limit ${PER_RUN}`);
  for (const m of finished.rows) sent += await deliver("done", m);
  return sent;
}

/** Avisa al administrador por Telegram. Si falla queda pendiente y se reintenta en la siguiente pasada. */
export async function alertLead(userId: string) {
  if (!telegramToken() || !(await telegramChatId()) || !(await isOn("telegram_lead"))) return false;
  // Se reclama primero para que no salga dos veces.
  const [l] = await db
    .update(schema.lead)
    .set({ telegramSentAt: new Date() })
    .where(and(eq(schema.lead.userId, userId), isNull(schema.lead.telegramSentAt)))
    .returning();
  if (!l) return false;
  const [u] = await db.select({ name: schema.user.name }).from(schema.user).where(eq(schema.user.id, userId));
  const base = process.env.BETTER_AUTH_URL ?? "";
  const ok = await sendTelegram(
    [
      `🎯 ${u?.name ?? "Un miembro"} cumplió el embudo`,
      `Quiere mejorar: ${needLabel(l.need)}`,
      l.comment && `Dice: ${l.comment}`,
      `Respóndele: ${base}/mensajes/${userId}`,
      `Perfil: ${base}/u/${userId}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  if (!ok) await db.update(schema.lead).set({ telegramSentAt: null }).where(eq(schema.lead.userId, userId));
  return ok;
}

export async function runFunnel() {
  const sent = await nudges();
  const pending = await db.select({ userId: schema.lead.userId }).from(schema.lead).where(isNull(schema.lead.telegramSentAt)).limit(PER_RUN);
  for (const p of pending) await alertLead(p.userId);
  return sent;
}

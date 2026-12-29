import { isOn } from "@/lib/outgoing";
import { and, asc, eq, gte, lte, ne, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { notify } from "@/lib/notify";

/**
 * Respuesta automática de bienvenida: unos minutos después de que alguien entra, Andrés le deja
 * un comentario en su tarjeta de nuevo miembro, con una pregunta para que conteste.
 * No usa inteligencia artificial ni gasta tokens: son textos fijos que se van rotando.
 * Escribe {nombre} donde va el primer nombre de la persona.
 */
export const WELCOME_REPLIES = [
  "¡Hola {nombre}! 👋 Qué bueno que ya estés aquí. Cuéntame, ¿en qué te puedo ayudar para empezar?",
  "Bienvenido/a, {nombre}. Quiero conocerte un poco: ¿tienes un negocio o estás empezando una idea? Cuéntame a qué te dedicas.",
  "{nombre}, qué gusto tenerte en AG Lab 🙌 ¿Qué te gustaría lograr con la IA en los próximos 90 días?",
  "¡Llegaste, {nombre}! Te estaba esperando 😄 Dime, ¿qué es lo que más tiempo te quita hoy en tu trabajo o tu negocio?",
  "Hola {nombre}, soy Andrés. Me encantaría saber qué te trajo a la comunidad. ¿Qué esperas aprender aquí?",
  "{nombre}, gracias por unirte 🙏 Para orientarte mejor: ¿ya usas alguna herramienta de IA o vas empezando desde cero?",
  "¡Bienvenido/a, {nombre}! 🧪 Cuéntame en una frase: ¿qué te gustaría automatizar o crear con IA?",
  "Hola {nombre} 👋 Aquí nadie se queda solo. ¿Tienes alguna duda o algo trabado con la IA? Escríbeme y lo vemos.",
  "{nombre}, qué bueno verte por aquí. ¿A qué te dedicas? Así te recomiendo por dónde empezar y qué recursos te sirven más.",
  "¡Hola {nombre}! Ya eres parte de AG Lab 🚀 Pregunta rápida: ¿qué te gustaría resolver primero con la IA?",
  "Bienvenido/a {nombre}. Dime una cosa: ¿tu idea es para un negocio propio, para tu empleo o por pura curiosidad?",
  "{nombre}, me alegra tenerte. Si me dices qué haces y qué te gustaría mejorar, te guío hacia lo que más te sirve 😉",
  "Hola {nombre} 🙌 ¿Cómo llegaste a la comunidad? Y sobre todo, ¿qué te gustaría que la IA hiciera por ti?",
  "¡Qué bueno que te unieras, {nombre}! ¿Ya tienes clientes o vas empezando? Cuéntame y vemos cómo la IA te da una mano.",
  "{nombre}, bienvenido/a a casa 🏠 Mi pregunta: ¿qué tarea repetitiva te gustaría quitarte de encima?",
  "Hola {nombre}, soy Andrés y estoy pendiente de tu llegada. ¿En qué te puedo ayudar hoy?",
  "¡Hola {nombre}! 👋 Para saber cómo acompañarte: ¿qué esperas de la IA, vender más, ahorrar tiempo o crear contenido?",
  "Un gusto, {nombre}. Cuéntame cómo va tu negocio o tu proyecto, y qué parte te gustaría hacer más fácil con IA.",
  "{nombre}, ya estás dentro 🎉 Antes de que explores, dime: ¿qué es lo que más te gustaría aprender primero?",
  "Bienvenido/a, {nombre}. No dudes en preguntar lo que sea, aquí las preguntas son bienvenidas. ¿Qué te gustaría saber?",
];

/** Solo se atienden las tarjetas creadas desde este día (no se escribe a quienes entraron antes). */
const FROM = new Date("2026-12-17T00:00:00Z");
const MAX_AGE_DAYS = 7;
/** Minutos de espera, para que se sienta como una persona y no como una máquina. */
const WAIT_MINUTES = 4;
const PER_RUN = 10;

function firstName(full: string) {
  const w = full.trim().split(/\s+/)[0] ?? "";
  return w ? w.charAt(0).toUpperCase() + w.slice(1) : "";
}

export function welcomeText(index: number, name: string) {
  return WELCOME_REPLIES[index % WELCOME_REPLIES.length].replaceAll("{nombre}", firstName(name) || "amigo/a");
}

export async function sendWelcomeReplies() {
  if (!(await isOn("welcome_replies"))) return 0;
  const [admin] = await db
    .select({ id: schema.user.id, name: schema.user.name })
    .from(schema.user)
    .where(eq(schema.user.role, "admin"))
    .orderBy(asc(schema.user.createdAt))
    .limit(1);
  if (!admin) return 0;

  const since = new Date(Math.max(FROM.getTime(), Date.now() - MAX_AGE_DAYS * 86_400_000));
  const ready = new Date(Date.now() - WAIT_MINUTES * 60_000);

  const cards = await db
    .select({ id: schema.post.id, authorId: schema.post.authorId, name: schema.user.name })
    .from(schema.post)
    .innerJoin(schema.user, eq(schema.user.id, schema.post.authorId))
    .where(
      and(
        eq(schema.post.kind, "intro"),
        eq(schema.post.status, "published"),
        eq(schema.user.status, "approved"),
        ne(schema.post.authorId, admin.id),
        gte(schema.post.createdAt, since),
        lte(schema.post.createdAt, ready),
        sql`not exists (select 1 from comment c where c.post_id = ${schema.post.id} and c.author_id = ${admin.id})`,
      ),
    )
    .orderBy(asc(schema.post.createdAt))
    .limit(PER_RUN);
  if (!cards.length) return 0;

  // Cuántas respuestas ya se enviaron: de ahí sale cuál toca, saltando de 7 en 7 para que no se note el orden.
  const [{ n }] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(schema.comment)
    .innerJoin(schema.post, eq(schema.post.id, schema.comment.postId))
    .where(and(eq(schema.comment.authorId, admin.id), eq(schema.post.kind, "intro")));

  let sent = 0;
  for (const card of cards) {
    const body = welcomeText((n + sent) * 7, card.name);
    await db.transaction(async (tx) => {
      await tx.insert(schema.comment).values({ postId: card.id, authorId: admin.id, body });
      await notify(
        card.authorId,
        { type: "comment", title: `${firstName(admin.name)} te respondió`, body: body.slice(0, 120), href: `/post/${card.id}` },
        tx,
      );
    });
    sent++;
  }
  return sent;
}

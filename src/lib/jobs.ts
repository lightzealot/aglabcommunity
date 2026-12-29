import { isOn } from "@/lib/outgoing";
import { and, desc, eq, gt, gte, isNull, lt, lte, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { announceNewCourses } from "@/lib/course-announcements";
import { runFunnel } from "@/lib/funnel";
import { bulkHeaders, emailLayout, esc, sendMail } from "@/lib/mail";
import { backfillNewsImages, ensureDailyNews } from "@/lib/news";
import { notify } from "@/lib/notify";
import { sendWelcomeReplies } from "@/lib/welcome-replies";
import { dateKey, TZ } from "@/lib/streak";

const base = () => process.env.BETTER_AUTH_URL ?? "";
const REMINDER_WINDOW_MIN = 60;

const fmtDateTime = (d: Date) =>
  new Intl.DateTimeFormat("es", {
    timeZone: TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);

/** Recordatorio (correo + campanita) a quienes confirmaron asistencia, ~1 hora antes. */
export async function sendEventReminders(now = new Date()) {
  const limit = new Date(now.getTime() + REMINDER_WINDOW_MIN * 60_000);
  const due = await db
    .update(schema.event)
    .set({ reminderSentAt: now })
    .where(
      and(
        isNull(schema.event.reminderSentAt),
        gt(schema.event.startsAt, now),
        lte(schema.event.startsAt, limit),
      ),
    )
    .returning();

  for (const ev of due) {
    const rsvps = await db
      .select({ id: schema.user.id, email: schema.user.email, wants: schema.user.emailNotifications })
      .from(schema.eventRsvp)
      .innerJoin(schema.user, eq(schema.user.id, schema.eventRsvp.userId))
      .where(and(eq(schema.eventRsvp.eventId, ev.id), eq(schema.user.status, "approved")));
    if (!rsvps.length) continue;

    const url = `${base()}/calendario/${ev.id}`;
    await notify(
      rsvps.map((r) => r.id),
      { type: "event_reminder", title: `Empieza pronto: ${ev.title}`, body: fmtDateTime(ev.startsAt), href: `/calendario/${ev.id}` },
    );
    const emailOn = await isOn("event_reminder");
    for (const r of rsvps.filter((r) => emailOn && r.wants)) {
      await sendMail({
        to: r.email,
        subject: `Hoy: ${ev.title}`,
        text: `${ev.title} empieza ${fmtDateTime(ev.startsAt)}. ${ev.link ?? url}`,
        html: emailLayout(
          ev.title,
          `Empieza ${fmtDateTime(ev.startsAt)} (hora de ${TZ}).`,
          { label: "Ver evento", url },
          "",
          "evento",
        ),
      }).catch((e) => console.error("[jobs] recordatorio falló", r.email, e));
    }
  }
  return due.length;
}

/** Resumen semanal: lunes 8:00 (hora de la comunidad). Corre una sola vez por semana. */
export async function sendWeeklyDigest(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "numeric", hour12: false })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  if (parts.weekday !== "Mon" || Number(parts.hour) % 24 < 8) return 0;
  // Antes de reclamar la semana: apagado no deja rastro.
  if (!(await isOn("weekly_digest"))) return 0;

  const key = `digest:${dateKey(now)}`;
  const claimed = await db.insert(schema.jobLog).values({ key }).onConflictDoNothing().returning();
  if (!claimed.length) return 0;

  const since = new Date(now.getTime() - 7 * 86_400_000);
  const until = new Date(now.getTime() + 7 * 86_400_000);

  const score = sql<number>`((select count(*) from post_like pl where pl.post_id = "post"."id") + (select count(*) from comment c where c.post_id = "post"."id"))::int`;
  const topPosts = await db
    .select({
      id: schema.post.id,
      title: schema.post.title,
      body: schema.post.body,
      author: schema.user.name,
      score,
    })
    .from(schema.post)
    .innerJoin(schema.user, eq(schema.user.id, schema.post.authorId))
    .where(and(eq(schema.post.status, "published"), gte(schema.post.createdAt, since)))
    .orderBy(desc(score), desc(schema.post.createdAt))
    .limit(5);
  const events = await db
    .select()
    .from(schema.event)
    .where(and(gt(schema.event.startsAt, now), lte(schema.event.startsAt, until)))
    .orderBy(schema.event.startsAt);
  const [{ newMembers }] = await db
    .select({ newMembers: sql<number>`count(*)::int` })
    .from(schema.user)
    .where(and(eq(schema.user.status, "approved"), gte(schema.user.createdAt, since), eq(schema.user.role, "member")));

  // Una noticia por día: las de los 7 días anteriores a hoy, de la más antigua a la más reciente.
  const weekNews = await db
    .select({ day: schema.news.day, title: schema.news.title, source: schema.news.source })
    .from(schema.news)
    .where(and(gte(schema.news.day, dateKey(since)), lt(schema.news.day, dateKey(now))))
    .orderBy(schema.news.day);

  if (!topPosts.length && !events.length && !weekNews.length) return 0;

  const snippet = (s: string) => (s.length > 120 ? `${s.slice(0, 117)}…` : s);
  const postsHtml = topPosts.length
    ? `<h3 style="margin:24px 0 8px">Lo más activo de la semana</h3><ul style="padding-left:18px;line-height:1.6">${topPosts
        .map(
          (p) =>
            `<li><a href="${esc(base())}/post/${p.id}" style="color:#1961d5">${esc(p.title || snippet(p.body) || `${p.author} se unió a la comunidad`)}</a> <span style="color:#8f8f8f">· ${esc(p.author)}</span></li>`,
        )
        .join("")}</ul>`
    : "";
  const eventsHtml = events.length
    ? `<h3 style="margin:24px 0 8px">Próximos eventos</h3><ul style="padding-left:18px;line-height:1.6">${events
        .map(
          (e) =>
            `<li><a href="${esc(base())}/calendario/${e.id}" style="color:#1961d5">${esc(e.title)}</a> <span style="color:#8f8f8f">· ${esc(fmtDateTime(e.startsAt))}</span></li>`,
        )
        .join("")}</ul>`
    : "";
  const newsHtml = weekNews.length
    ? `<h3 style="margin:24px 0 8px">Las noticias de IA de la semana</h3><ul style="padding-left:18px;line-height:1.6">${weekNews
        .map(
          (n) =>
            `<li style="margin-bottom:6px"><a href="${esc(base())}/noticias/${n.day}" style="color:#1961d5">${esc(n.title)}</a> <span style="color:#8f8f8f">· ${esc(n.source)}</span></li>`,
        )
        .join("")}</ul>`
    : "";
  const intro = newMembers > 0 ? `Esta semana se unieron ${newMembers} miembro${newMembers === 1 ? "" : "s"} nuevo${newMembers === 1 ? "" : "s"}.` : "";
  const html = emailLayout("Tu resumen semanal", intro, { label: "Entrar a AG Lab", url: base() }, newsHtml + postsHtml + eventsHtml, "hola").replace(
    "AG Lab · comunidad.andresgomez.store",
    `AG Lab · <a href="${esc(base())}/perfil" style="color:#8f8f8f">Dejar de recibir estos correos</a>`,
  );

  const recipients = await db
    .select({ email: schema.user.email })
    .from(schema.user)
    .where(and(eq(schema.user.status, "approved"), eq(schema.user.emailNotifications, true)));
  let sent = 0;
  for (const r of recipients) {
    try {
      await sendMail({ to: r.email, subject: "Tu resumen semanal · AG Lab", text: `Tu resumen semanal: ${base()}`, html, headers: bulkHeaders() });
      sent++;
    } catch (e) {
      console.error("[jobs] resumen falló", r.email, e);
    }
  }
  return sent;
}

export async function runJobs(now = new Date()) {
  const reminders = await sendEventReminders(now);
  const digest = await sendWeeklyDigest(now);
  const news = await ensureDailyNews(now).catch((e) => {
    console.error("[jobs] noticia del día falló", e);
    return false;
  });
  await backfillNewsImages().catch((e) => console.error("[jobs] fotos de noticias falló", e));
  await announceNewCourses().catch((e) => console.error("[jobs] aviso de curso nuevo falló", e));
  await sendWelcomeReplies().catch((e) => console.error("[jobs] respuesta de bienvenida falló", e));
  await runFunnel().catch((e) => console.error("[jobs] embudo falló", e));
  return { reminders, digest, news };
}

const g = globalThis as unknown as { jobsStarted?: boolean };

export function startJobs() {
  if (g.jobsStarted) return;
  g.jobsStarted = true;
  const tick = () =>
    runJobs().catch((e) => console.error("[jobs] error", e));
  setTimeout(tick, 15_000);
  setInterval(tick, 5 * 60_000);
  console.log("[jobs] programados: recordatorios cada 5 min, resumen los lunes 8:00, noticia del día");
}

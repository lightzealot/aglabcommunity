import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { announceToMembers } from "@/lib/announce";

/** Avisos de cursos nuevos. Cada uno se envía una sola vez (registro en job_log). */
const NEW_COURSES = [
  {
    slug: "ia-desde-cero",
    title: "🎓 Nuevo curso: IA desde cero",
    body: "Si nunca has usado inteligencia artificial, este es para ti: qué es, los términos explicados fácil y tu primera conversación, paso a paso. Ya está de primero en Cursos y es gratis.",
    email: true,
  },
];

export async function announceNewCourses() {
  let sent = 0;
  for (const a of NEW_COURSES) {
    const [course] = await db
      .select({ id: schema.course.id })
      .from(schema.course)
      .where(and(eq(schema.course.slug, a.slug), eq(schema.course.published, true)));
    if (!course) continue;
    const claimed = await db.insert(schema.jobLog).values({ key: `announce:course:${a.slug}` }).onConflictDoNothing().returning();
    if (!claimed.length) continue;
    sent += await announceToMembers({ title: a.title, body: a.body, href: `/cursos/${a.slug}`, email: a.email });
  }
  return sent;
}

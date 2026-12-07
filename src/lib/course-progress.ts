import { eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";

const { lessonProgress, lesson, courseModule, course } = schema;

/** Quién ha avanzado en un curso: lecciones completadas por miembro y cuántos completaron cada lección. */
export async function courseProgress(courseId: string) {
  const [{ total }] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(lesson)
    .innerJoin(courseModule, eq(courseModule.id, lesson.moduleId))
    .where(eq(courseModule.courseId, courseId));

  const members = await db
    .select({
      id: schema.user.id,
      name: schema.user.name,
      email: schema.user.email,
      done: sql<number>`count(*)::int`,
      first: sql<string>`(min(${lessonProgress.completedAt}) at time zone 'UTC')`,
      last: sql<string>`(max(${lessonProgress.completedAt}) at time zone 'UTC')`,
    })
    .from(lessonProgress)
    .innerJoin(lesson, eq(lesson.id, lessonProgress.lessonId))
    .innerJoin(courseModule, eq(courseModule.id, lesson.moduleId))
    .innerJoin(schema.user, eq(schema.user.id, lessonProgress.userId))
    .where(eq(courseModule.courseId, courseId))
    .groupBy(schema.user.id, schema.user.name, schema.user.email)
    .orderBy(sql`count(*) desc`, sql`max(${lessonProgress.completedAt}) desc`);

  const perLesson = await db
    .select({ id: lessonProgress.lessonId, n: sql<number>`count(*)::int` })
    .from(lessonProgress)
    .innerJoin(lesson, eq(lesson.id, lessonProgress.lessonId))
    .innerJoin(courseModule, eq(courseModule.id, lesson.moduleId))
    .where(eq(courseModule.courseId, courseId))
    .groupBy(lessonProgress.lessonId);

  return {
    total,
    members: members.map((m) => ({ ...m, first: new Date(m.first), last: new Date(m.last), finished: total > 0 && m.done >= total })),
    lessonCounts: new Map(perLesson.map((r) => [r.id, r.n])),
  };
}

/** Por curso: cuántos miembros lo empezaron y cuántos lo terminaron (para la lista del admin). */
export async function courseStats() {
  const totals = await db
    .select({ courseId: courseModule.courseId, total: sql<number>`count(*)::int` })
    .from(lesson)
    .innerJoin(courseModule, eq(courseModule.id, lesson.moduleId))
    .groupBy(courseModule.courseId);
  const perUser = await db
    .select({ courseId: courseModule.courseId, userId: lessonProgress.userId, done: sql<number>`count(*)::int` })
    .from(lessonProgress)
    .innerJoin(lesson, eq(lesson.id, lessonProgress.lessonId))
    .innerJoin(courseModule, eq(courseModule.id, lesson.moduleId))
    .innerJoin(course, eq(course.id, courseModule.courseId))
    .groupBy(courseModule.courseId, lessonProgress.userId);

  const total = new Map(totals.map((t) => [t.courseId, t.total]));
  const stats = new Map<string, { started: number; finished: number }>();
  for (const r of perUser) {
    const s = stats.get(r.courseId) ?? { started: 0, finished: 0 };
    s.started++;
    if (r.done >= (total.get(r.courseId) ?? Infinity)) s.finished++;
    stats.set(r.courseId, s);
  }
  return stats;
}

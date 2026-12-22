import { Cover, COVER_GRID } from "@/components/cover";
import Link from "next/link";
import { PaidOverlay, PaidTag } from "@/components/paid-lock";
import { EmptyState } from "@/components/mobi";
import { listCourses } from "@/lib/courses";
import { requireMember } from "@/lib/session";

export const metadata = { title: "Cursos" };

export default async function ClassroomPage() {
  const { user } = await requireMember();
  const courses = await listCourses(user);

  return (
    <>
      {courses.length === 0 ? (
        <EmptyState pose="leyendo">Pronto habrá cursos disponibles.</EmptyState>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => {
            const pct = c.total ? Math.round((c.done / c.total) * 100) : 0;
            return (
              <article key={c.id} className="card flex flex-col overflow-hidden transition hover:shadow-md">
                <Link href={`/classroom/${c.id}`} className="group flex flex-1 flex-col">
                  <div className="relative aspect-[16/9] bg-accent-soft">
                    {c.coverUrl ? (
                      <Cover src={c.coverUrl} priority={i < 3} sizes={COVER_GRID} />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="display text-6xl text-accent">{c.title.slice(0, 1)}</span>
                      </div>
                    )}
                    {c.isPaid &&
                      (user.role === "admin" || !c.hasAccess ? (
                        <PaidOverlay />
                      ) : (
                        <PaidTag className="absolute top-2 right-2">Tienes acceso</PaidTag>
                      ))}
                    {!c.published && (
                      <span className="absolute top-2 left-2 z-10 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ash">
                        Borrador
                      </span>
                    )}
                  </div>
                  <div className="flex-1 px-4 pt-4">
                    <h2 className="text-lg leading-snug font-bold uppercase group-hover:text-accent">{c.title}</h2>
                    <p className="mt-1 line-clamp-2 min-h-10 text-sm text-ash">{c.description}</p>
                  </div>
                </Link>
                <CourseAction id={c.id} hasAccess={c.hasAccess} total={c.total} done={c.done} pct={pct} next={c.nextLessonId} title={c.title} />
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}

/** Pie de la tarjeta: cuánto llevas y el botón que te deja en la lección que sigue. */
function CourseAction({ id, title, hasAccess, total, done, pct, next }: { id: string; title: string; hasAccess: boolean; total: number; done: number; pct: number; next: string | null }) {
  const course = `/classroom/${id}`;
  const started = hasAccess && done > 0;
  const finished = started && done === total;
  const [label, href] = !hasAccess || total === 0
    ? ["Ver curso", course]
    : finished
      ? ["Repasar", course]
      : [started ? "Continuar" : "Empezar", next ? `${course}/${next}` : course];
  return (
    <div className="p-4">
      {started && (
        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-veil">
          <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
        </div>
      )}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-ash">
          {finished ? "✓ Completado" : started ? `${done} de ${total} lecciones` : total === 0 ? "Muy pronto" : `${total} ${total === 1 ? "lección" : "lecciones"}`}
        </p>
        <Link href={href} aria-label={`${label}: ${title}`} className={`btn ${finished || !hasAccess || total === 0 ? "btn-ghost" : "btn-primary"} !px-4 !py-2`}>
          {label}
        </Link>
      </div>
    </div>
  );
}

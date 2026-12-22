import { eq } from "drizzle-orm";
import Link from "next/link";
import { db, schema } from "@/db";
import { NEEDS } from "@/lib/lead-needs";
import { requireMember } from "@/lib/session";
import { sendLead } from "./actions";

export const metadata = { title: "Trabajemos en tu empresa" };

const STEPS = [
  ["Diagnóstico", "Entendemos el proceso actual y cuánto tiempo requiere."],
  ["Priorización", "Elegimos dónde empezar según impacto y esfuerzo."],
  ["Optimización", "Simplificamos pasos y resolvemos cuellos de botella."],
  ["Implementación", "Integramos IA o automatización donde aporte valor."],
  ["Medición", "Comparamos el antes y el después."],
];

export default async function TrabajemosPage() {
  const { user } = await requireMember();
  const [sent] = await db.select({ userId: schema.lead.userId }).from(schema.lead).where(eq(schema.lead.userId, user.id));

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <section className="card p-6">
        <p className="label mb-2">Sprint de Eficiencia Operativa con IA</p>
        <h1 className="display text-4xl sm:text-5xl">
          Trabajemos en tu empresa<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-ash">
          Reviso un proceso de tu empresa, simplifico las tareas manuales e implemento las mejoras acordadas con IA o
          automatización. Después medimos el cambio. Un proceso, una mejora que podamos medir.
        </p>
        <ol className="mt-5 space-y-3">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">{i + 1}</span>
              <p className="text-sm text-ash">
                <span className="font-semibold text-ink">{title}.</span> {text}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-hollow">El alcance, el plazo y la inversión se definen después de revisar el proceso.</p>
      </section>

      <section className="card p-6">
        {sent ? (
          <>
            <h2 className="text-lg font-semibold">¡Listo! Ya recibí tu mensaje</h2>
            <p className="mt-1 text-sm text-ash">Te escribo por el chat de la comunidad. Si quieres adelantar, haz el diagnóstico de tu empresa.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="https://diagnostico.andresgomez.store" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Hacer el diagnóstico
              </a>
              <Link href="/mensajes" className="btn btn-ghost">
                Ir a mis mensajes
              </Link>
            </div>
          </>
        ) : (
          <form action={sendLead}>
            <fieldset>
              <legend className="text-lg font-semibold">¿Qué le quita más tiempo a tu equipo?</legend>
              <div className="mt-3 space-y-2">
                {NEEDS.map((n) => (
                  <label key={n.id} className="flex cursor-pointer items-center gap-3 rounded-lg border border-hairline px-3 py-2.5 text-sm has-checked:border-accent has-checked:bg-accent-soft">
                    <input type="radio" name="need" value={n.id} required className="accent-(--color-accent)" />
                    {n.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-4 block text-sm font-semibold" htmlFor="comment">
              Cuéntame un poco más <span className="font-normal text-hollow">(opcional)</span>
            </label>
            <textarea id="comment" name="comment" rows={3} maxLength={600} className="input mt-1 w-full" placeholder="A qué se dedica tu empresa y qué tarea se repite" />
            <button className="btn btn-primary mt-4">Quiero que lo revisemos</button>
            <p className="mt-2 text-xs text-hollow">Al enviarlo, Andrés recibe tu nombre y lo que escribas para contactarte.</p>
          </form>
        )}
      </section>
    </div>
  );
}

import Link from "next/link";
import { Mobi } from "@/components/mobi";
import { LEVEL_THRESHOLDS, levelOf, pointsToNext } from "@/lib/levels";

/** Saludo pequeño con el nivel y la barra de progreso hacia el siguiente. */
export function FeedWelcome({ name, points }: { name: string; points: number }) {
  const level = levelOf(points);
  const left = pointsToNext(points);
  const from = LEVEL_THRESHOLDS[level - 1];
  const to = left === null ? points : LEVEL_THRESHOLDS[level];
  const pct = left === null ? 100 : Math.max(4, Math.round(((points - from) / (to - from)) * 100));

  return (
    <section className="card feed-in p-3">
      <Link href="/ranking" className="group flex items-center gap-3">
        <Mobi pose="hola" size={52} />
        <div className="min-w-0 flex-1">
          <h1 className="display truncate text-2xl">
            Hola, {name.split(" ")[0]}
            <span className="text-accent">.</span>
          </h1>
          <p className="text-xs font-semibold">
            Nivel {level} · <span className="text-accent">{points} pts</span>
          </p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-veil">
            <div className="level-bar h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-[11px] text-hollow group-hover:text-ink">
            {left === null ? "Nivel máximo" : `Te faltan ${left} para el nivel ${level + 1}`}
          </p>
        </div>
      </Link>
    </section>
  );
}

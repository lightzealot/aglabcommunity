import type { MobiPose } from "@/components/mobi";

/** Qué hace y qué dice Mobi según el momento del evento y la persona. */
export function eventMoment(
  e: { startsAt: Date; finished: boolean; going: boolean; attended: boolean },
  now = new Date(),
): { pose: MobiPose; title: string; text: string; live: boolean } {
  const live = !e.finished && e.startsAt.getTime() <= now.getTime();
  const say = (pose: MobiPose, title: string, text: string) => ({ pose, title, text, live });
  if (e.attended) return say("logro", "¡Estuviste ahí!", "Sumaste 10 puntos. Cuenta en los comentarios qué te llevas.");
  if (e.finished) return say("gracias", "Este evento ya terminó", "Gracias por pasar. Los comentarios siguen abiertos.");
  if (live) return say("envivo", "¡Estamos en vivo!", e.going ? "Tu lugar está listo: entra al evento." : "Todavía puedes entrar.");
  if (e.going) return say("evento", "Tu lugar está apartado", "Te aviso poco antes de que empiece.");
  return say("mira", "¿Nos acompañas?", "Confirma tu asistencia y te aviso antes de que empiece.");
}

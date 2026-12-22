import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { UUID_RE } from "@/lib/courses";
import { isInternalPath } from "@/lib/notify";
import { getSession } from "@/lib/session";

// Redirección relativa: detrás de un proxy, `req.url` trae la dirección interna del
// contenedor (localhost:3000). Con `Location` relativo el navegador usa el dominio real.
const redirectTo = (path: string) =>
  new Response(null, { status: 303, headers: { Location: path } });

// Marca como leída y redirige al destino de la notificación.
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return redirectTo("/login");
  const { id } = await ctx.params;
  let target = "/notificaciones";
  if (UUID_RE.test(id)) {
    const [n] = await db
      .update(schema.notification)
      .set({ readAt: new Date() })
      .where(and(eq(schema.notification.id, id), eq(schema.notification.userId, session.user.id)))
      .returning({ type: schema.notification.type, href: schema.notification.href });
    // Los avisos (y lo que no tiene destino) abren su propia página, con el botón y la respuesta.
    if (n) target = n.type !== "announcement" && isInternalPath(n.href) ? n.href : `/notificaciones/${id}`;
  }
  return redirectTo(target);
}

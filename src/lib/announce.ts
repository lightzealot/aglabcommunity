import { and, eq, ne } from "drizzle-orm";
import { db, schema } from "@/db";
import { bulkHeaders, emailLayout, sendMail } from "@/lib/mail";
import { notify } from "@/lib/notify";

type Announcement = { title: string; body?: string; href?: string; email: boolean };

/** Aviso a todos los miembros aprobados: campanita y, si se pide, correo (a quien no se haya dado de baja). */
export async function announceToMembers({ title, body, href, email }: Announcement, exceptId?: string) {
  const recipients = await db
    .select({ id: schema.user.id, email: schema.user.email, wants: schema.user.emailNotifications })
    .from(schema.user)
    .where(and(eq(schema.user.status, "approved"), exceptId ? ne(schema.user.id, exceptId) : ne(schema.user.role, "admin")));

  await notify(
    recipients.map((m) => m.id),
    { type: "announcement", title, body, href },
  );

  if (email) {
    const base = process.env.BETTER_AUTH_URL ?? "";
    // En segundo plano y de a uno, con pausa: no bloquea y evita topes del servidor de correo.
    const wanting = recipients.filter((r) => r.wants);
    void (async () => {
      for (const m of wanting) {
        await sendMail({
          to: m.email,
          subject: title,
          text: `${title}\n${body ?? ""}\n${base}${href ?? ""}\n\nPara dejar de recibir estos correos: ${base}/perfil`,
          html: emailLayout(title, body ?? "", { label: "Abrir en la comunidad", url: `${base}${href ?? "/"}` }).replace(
            "AG Lab · comunidad.andresgomez.store",
            `AG Lab · <a href="${base}/perfil" style="color:#8f8f8f">Dejar de recibir estos correos</a>`,
          ),
          headers: bulkHeaders(),
        }).catch((e) => console.error("[anuncio] correo falló", m.email, e));
        await new Promise((r) => setTimeout(r, 1500));
      }
    })();
  }
  return recipients.length;
}

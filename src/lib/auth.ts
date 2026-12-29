import { adminRecipients, isOn } from "@/lib/outgoing";
import { eq } from "drizzle-orm";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db, schema } from "@/db";
import { isGoogleEnabled } from "@/lib/google";
import { notify } from "@/lib/notify";
import { getRequireApproval } from "@/lib/settings";
import { sourceFromHeaders } from "@/lib/signup-source";
import { inviteFromHeaders } from "@/lib/invite";
import { ensureJoinCard } from "@/lib/join-card";
import { emailLayout, sendMail } from "@/lib/mail";

const adminEmails = (process.env.ADMIN_EMAIL ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

const googleEnabled = isGoogleEnabled();

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  baseURL: process.env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    sendResetPassword: async ({ user, url }) => {
      await sendMail({
        to: user.email,
        subject: "Restablece tu contraseña · AG Lab",
        text: `Restablece tu contraseña aquí: ${url}`,
        html: emailLayout(
          "Restablece tu contraseña",
          "Recibimos una solicitud para cambiar tu contraseña. Si no fuiste tú, ignora este correo.",
          { label: "Cambiar contraseña", url },
        ),
      });
    },
  },
  socialProviders: googleEnabled
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      }
    : {},
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "member", input: false },
      status: { type: "string", defaultValue: "pending", input: false },
      points: { type: "number", defaultValue: 0, input: false },
      onboarded: { type: "boolean", defaultValue: false, input: false },
      signupSource: { type: "string", required: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user, context) => {
          const isAdmin = adminEmails.includes(user.email.toLowerCase());
          // Con la aprobación manual desactivada, los nuevos miembros entran directo.
          const approved = isAdmin || !(await getRequireApproval());
          // Atribución: el recurso que vio antes de registrarse (cookie), si existe.
          const signupSource = await sourceFromHeaders(
            context?.request?.headers ?? (context as { headers?: Headers } | null)?.headers,
          );
          return {
            data: {
              ...user,
              role: isAdmin ? "admin" : "member",
              status: approved ? "approved" : "pending",
              onboarded: true, // ya no hay formulario de perfil: entra directo a su tarjeta
              ...(signupSource ? { signupSource } : {}),
            },
          };
        },
        after: async (user, context) => {
          // Invitado a un evento: si entra directo, queda confirmado y se avisa a quien lo invitó.
          try {
            const inv = await inviteFromHeaders(context?.request?.headers ?? (context as { headers?: Headers } | null)?.headers);
            const [me] = inv ? await db.select({ status: schema.user.status }).from(schema.user).where(eq(schema.user.id, user.id)) : [];
            if (inv && me?.status === "approved") {
              await db.insert(schema.eventRsvp).values({ userId: user.id, eventId: inv.eventId }).onConflictDoNothing();
              await notify(user.id, { type: "welcome", title: `Tu lugar en "${inv.title}" está confirmado`, href: `/calendario/${inv.eventId}` });
              if (inv.refId && inv.refId !== user.id) {
                await notify(inv.refId, {
                  type: "invite",
                  title: `${user.name} se unió con tu invitación`,
                  body: `Aceptó tu invitación a "${inv.title}" y ya está en la comunidad.`,
                  href: `/u/${user.id}`,
                });
              }
            }
          } catch (e) {
            console.error("[invitación] no se pudo registrar", e);
          }
          if (adminEmails.includes(user.email.toLowerCase())) return;
          const base = process.env.BETTER_AUTH_URL ?? "";
          const [row] = await db
            .select({ status: schema.user.status })
            .from(schema.user)
            .where(eq(schema.user.id, user.id));
          const joined = row?.status === "approved";

          // Todo miembro nuevo tiene su tarjeta en el feed, escriba o no un mensaje.
          await ensureJoinCard(user.id, joined ? "published" : "pending").catch((e) =>
            console.error("[tarjeta] no se pudo crear", e),
          );

          if (joined) {
            await notify(user.id, {
              type: "welcome",
              title: "¡Bienvenido a AG Lab!",
              body: "Ya eres parte de la comunidad.",
              href: "/",
            });
          }
          const subject = joined ? `Nuevo miembro: ${user.name}` : `Nueva solicitud: ${user.name}`;
          const text = joined
            ? `${user.name} (${user.email}) se unió a AG Lab.`
            : `${user.name} (${user.email}) pidió acceso a AG Lab.`;
          if (!(await isOn("admin_new_member"))) return;
          await Promise.all(
            (await adminRecipients(adminEmails)).map((to) =>
              sendMail({
                to,
                subject,
                text,
                html: emailLayout(
                  joined ? "Nuevo miembro" : "Nueva solicitud de acceso",
                  text,
                  { label: "Ver usuarios", url: `${base}/admin/usuarios` },
                ),
              }).catch((e) => console.error("[mail] aviso admin falló", e)),
            ),
          );
        },
      },
    },
  },
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;

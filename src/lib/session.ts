import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/lib/auth";

/** Una sola consulta por carga aunque la pidan el marco y la página. */
export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));

/** Exige sesión de usuario aprobado. */
export async function requireMember() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!session.user.onboarded) redirect("/onboarding");
  if (session.user.status !== "approved") redirect("/pendiente");
  return session;
}

export async function requireAdmin() {
  const session = await requireMember();
  if (session.user.role !== "admin") redirect("/");
  return session;
}

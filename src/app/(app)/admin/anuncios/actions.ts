"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { announceToMembers } from "@/lib/announce";
import { isInternalPath } from "@/lib/notify";
import { requireAdmin } from "@/lib/session";

export type AnnounceState = { error?: string; ok?: boolean; count?: number };

const announceSchema = z.object({
  title: z.string().trim().min(1, "Escribe un título.").max(120, "Máximo 120 caracteres."),
  body: z.string().trim().max(1000, "Máximo 1000 caracteres.").optional(),
  href: z.string().trim().optional(),
});

/** Aviso del administrador: llega como notificación a todos los miembros aprobados. */
export async function sendAnnouncement(_prev: AnnounceState, formData: FormData): Promise<AnnounceState> {
  const admin = await requireAdmin();
  const parsed = announceSchema.safeParse({
    title: formData.get("title"),
    body: formData.get("body") || undefined,
    href: formData.get("href") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { title, body, href } = parsed.data;
  if (href && !isInternalPath(href)) return { error: "El enlace debe empezar con / (una página de la comunidad)." };

  const count = await announceToMembers({ title, body, href, email: formData.get("email") === "on" }, admin.user.id);

  revalidatePath("/", "layout");
  return { ok: true, count };
}

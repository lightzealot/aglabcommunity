"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { ADMIN_NOTIFY_EMAILS, OUTGOING, settingKey } from "@/lib/outgoing";
import { requireAdmin } from "@/lib/session";
import { setSetting } from "@/lib/settings";

const PAGE = "/admin/configuracion";

export async function saveOutgoing(formData: FormData) {
  await requireAdmin();
  const emails = String(formData.get("emails") ?? "")
    .split(/[,;\s]+/)
    .filter(Boolean);
  if (emails.length > 5 || !emails.every((e) => z.email().safeParse(e).success)) redirect(`${PAGE}?envios=correo#envios`);

  await setSetting(ADMIN_NOTIFY_EMAILS, emails.length ? emails.join(",") : null);
  // Solo se guardan los apagados; encendido es lo normal.
  for (const item of OUTGOING) await setSetting(settingKey(item.key), formData.has(item.key) ? null : "false");

  revalidatePath(PAGE);
  redirect(`${PAGE}?envios=guardado#envios`);
}

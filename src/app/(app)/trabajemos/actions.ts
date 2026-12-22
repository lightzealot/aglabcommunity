"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db";
import { alertLead } from "@/lib/funnel";
import { NEEDS, needLabel } from "@/lib/lead-needs";
import { notify } from "@/lib/notify";
import { requireMember } from "@/lib/session";
import { eq } from "drizzle-orm";

export async function sendLead(formData: FormData) {
  const { user } = await requireMember();
  const need = String(formData.get("need") ?? "");
  if (!NEEDS.some((n) => n.id === need)) redirect("/trabajemos");
  const comment = String(formData.get("comment") ?? "").trim().slice(0, 600);

  const created = await db.insert(schema.lead).values({ userId: user.id, need, comment }).onConflictDoNothing().returning();
  if (created.length) {
    const admins = await db.select({ id: schema.user.id }).from(schema.user).where(eq(schema.user.role, "admin"));
    await notify(
      admins.map((a) => a.id),
      { type: "announcement", title: `🎯 ${user.name} quiere hablar de su empresa`, body: needLabel(need), href: `/mensajes/${user.id}` },
    );
    await alertLead(user.id).catch((e) => console.error("[embudo] aviso falló", e));
  }
  revalidatePath("/trabajemos");
  redirect("/trabajemos");
}

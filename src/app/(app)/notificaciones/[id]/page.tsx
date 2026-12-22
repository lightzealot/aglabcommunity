import { and, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { linkify } from "@/components/linkify";
import { NoticeReply } from "@/components/notice-reply";
import { db, schema } from "@/db";
import { UUID_RE } from "@/lib/courses";
import { isInternalPath } from "@/lib/notify";
import { replyRecipient } from "@/lib/reply-recipient";
import { requireMember } from "@/lib/session";
import { timeAgo } from "@/lib/time";

export const metadata = { title: "Aviso" };

export default async function AvisoPage({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireMember();
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();
  const [n] = await db
    .select()
    .from(schema.notification)
    .where(and(eq(schema.notification.id, id), eq(schema.notification.userId, user.id)));
  if (!n) notFound();

  // "/" solo significa "sin destino": no vale un botón que lleve al inicio.
  const href = isInternalPath(n.href) && n.href !== "/" ? n.href : null;
  const youtube = href === "/youtube";
  const admin = await replyRecipient(user.id);

  return (
    <>
      <Link href="/notificaciones" className="text-sm text-ash hover:text-ink">
        ‹ Todas las notificaciones
      </Link>
      <article className="card mt-3 p-5 sm:p-6">
        <p className="label mb-2">
          {n.type === "announcement" ? "Aviso" : "Notificación"} · {timeAgo(n.createdAt)}
        </p>
        <h1 className="text-2xl font-bold">{n.title}</h1>
        {n.body && <p className="mt-3 whitespace-pre-line">{linkify(n.body)}</p>}
        {href && (
          <a href={href} {...(youtube ? { target: "_blank", rel: "noopener" } : {})} className="btn btn-primary mt-5">
            {youtube ? "Ver en YouTube" : "Abrir"} →
          </a>
        )}
      </article>
      {admin && <NoticeReply noticeId={n.id} to={admin.id} name={admin.name.split(" ")[0]} />}
    </>
  );
}

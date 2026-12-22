import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { CommentIcon, PinIcon } from "@/components/icons";
import { LikeButton, SharePost } from "@/components/like-button";
import { Mobi } from "@/components/mobi";
import { linkify } from "@/components/linkify";
import { PostBody } from "@/components/post-body";
import { timeAgo, timeShort } from "@/lib/time";

export type FeedPost = {
  id: string;
  title: string | null;
  body: string;
  imageUrl: string | null;
  pinned: boolean;
  kind: "intro" | "post";
  createdAt: Date;
  authorId: string;
  authorName: string;
  authorImage: string | null;
  authorPoints: number;
  authorHandle?: string | null;
  authorCountry?: string | null;
  authorSince?: Date | null;
  boardName: string;
  likes: number;
  comments: number;
  liked: boolean;
  lastCommentAt: Date | null;
  commenters: { id: string; name: string; image: string | null }[];
};

/** "10h" si es reciente, "jun. 22" si es más viejo. */
function when(d: Date) {
  const days = (Date.now() - d.getTime()) / 86_400_000;
  if (days < 7) return timeShort(d);
  return new Intl.DateTimeFormat("es", { month: "short", day: "numeric" }).format(d);
}

function IntroCard({ p }: { p: FeedPost }) {
  const first = p.authorName.split(" ")[0];
  const since = p.authorSince
    ? new Date(p.authorSince).toLocaleDateString("es", { month: "long", year: "numeric" })
    : null;
  // "Nuevo" solo durante las primeras 2 semanas desde que se unió; después es una presentación a secas.
  const isNew = !!p.authorSince && Date.now() - new Date(p.authorSince).getTime() < 14 * 86_400_000;
  return (
    <article className="card feed-in overflow-hidden transition-shadow hover:shadow-md">
      <div className={`intro-band ${isNew ? "" : "intro-band-old"} relative h-10`} aria-hidden>
        <span className="absolute top-2 right-3 rounded-full bg-black/30 px-2.5 py-1 font-mono text-[10px] tracking-widest text-white uppercase backdrop-blur">
          {isNew ? "Nuevo miembro" : "Presentación"}
        </span>
      </div>
      <div className="px-4 pb-3">
        <div className="-mt-5 flex items-start gap-3">
          <Link href={`/u/${p.authorId}`} className={`intro-avatar ${isNew ? "" : "intro-avatar-old"} shrink-0 rounded-full p-[3px]`}>
            <span className="block rounded-full ring-4 ring-paper">
              <Avatar name={p.authorName} image={p.authorImage} size={48} />
            </span>
          </Link>
          <div className="min-w-0 flex-1 pt-6">
            <Link href={`/u/${p.authorId}`} className="block truncate text-base leading-tight font-bold hover:text-accent">
              {p.authorName}
            </Link>
            <p className="truncate text-xs text-hollow">
              {[p.authorHandle ? `@${p.authorHandle}` : null, p.authorCountry, since ? `desde ${since}` : null]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
        </div>

        <p className="mt-2 text-sm font-semibold">
          <span className="wave inline-block">👋</span>{" "}
          {!p.body
            ? `${first} se unió a la comunidad`
            : isNew
              ? `${first} se unió y le dejó unas palabras a la comunidad`
              : `${first} se presentó a la comunidad`}
        </p>
        {p.body ? (
          <blockquote className={`mt-2 rounded-lg border-l-4 ${isNew ? "border-[#e0aa2c]" : "border-[#7c5cff]"} bg-veil px-3 py-2`}>
            <PostBody text={p.body} />
          </blockquote>
        ) : (
          <div className="mt-1 flex items-center gap-2 text-sm text-ash">
            <Mobi pose="bienvenido" size={32} />
            <p>{isNew ? "¡Dale la bienvenida!" : "Salúdale cuando quieras."}</p>
          </div>
        )}

        <footer className="mt-2 flex flex-wrap items-center gap-2">
          <Link href={`/post/${p.id}`} scroll={false} className={`btn ${isNew ? "btn-primary" : "btn-ghost"} !rounded-full !py-1.5`}>
            {isNew ? "Darle la bienvenida" : "Responder"}
          </Link>
          <LikeButton postId={p.id} count={p.likes} liked={p.liked} />
          <Link href={`/post/${p.id}`} scroll={false} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-ash transition-colors hover:bg-veil hover:text-ink">
            <CommentIcon /> {p.comments}
          </Link>
          {p.commenters.length > 0 && (
            <span className="flex -space-x-1.5">
              {p.commenters.map((c) => (
                <span key={c.id} className="rounded-full ring-2 ring-paper" title={c.name}>
                  <Avatar name={c.name} image={c.image} size={24} />
                </span>
              ))}
            </span>
          )}
          <span className="ml-auto text-xs text-hollow">{when(p.createdAt)}</span>
        </footer>
      </div>
    </article>
  );
}

export function PostCard({ p, full = false }: { p: FeedPost; full?: boolean }) {
  if (p.kind === "intro" && !full && !p.pinned) return <IntroCard p={p} />;
  const body = p.body || (p.kind === "intro" ? "Se unió a la comunidad. ¡Dale la bienvenida! 👋" : "");
  return (
    <article className={`card feed-in p-4 transition-shadow hover:shadow-md ${full ? "sm:p-5" : ""} ${p.pinned ? "!border-[#f2c14e] shadow-[0_0_0_1px_#f2c14e33]" : ""}`}>
      <header className="flex items-center gap-3">
        <Avatar name={p.authorName} image={p.authorImage} points={p.authorPoints} size={36} />
        <div className="min-w-0 flex-1">
          <Link href={`/u/${p.authorId}`} className="text-sm font-semibold hover:text-accent">
            {p.authorName}
          </Link>
          <p className="text-xs text-hollow">
            {full ? timeAgo(p.createdAt) : when(p.createdAt)} ·{" "}
            <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[11px] font-semibold text-accent">{p.boardName}</span>
          </p>
        </div>
        {p.pinned && (
          <span className="flex items-center gap-1 text-xs font-semibold text-ink">
            <PinIcon size={14} /> Fijado
          </span>
        )}
        {p.kind === "intro" && <span className="label !text-ash">Presentación</span>}
      </header>

      {full ? (
        <div className="mt-3 flex flex-col gap-4">
          <div className="min-w-0">
            {p.title && <h1 className="display text-4xl">{p.title}</h1>}
            <p className="mt-1 text-[0.9375rem] break-words whitespace-pre-line">{linkify(body)}</p>
          </div>
          {p.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.imageUrl} alt="" className="max-h-[28rem] rounded border border-hairline object-cover" />
          )}
        </div>
      ) : (
        <Link href={`/post/${p.id}`} scroll={false} className="group mt-2 flex gap-4">
          <div className="min-w-0 flex-1">
            {p.title && <h2 className="text-lg leading-snug font-semibold group-hover:text-accent">{p.title}</h2>}
            <p className="mt-0.5 line-clamp-2 text-[0.9375rem] break-words text-ash">{body}</p>
          </div>
          {p.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.imageUrl} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-lg border border-hairline object-cover sm:w-28" />
          )}
        </Link>
      )}

      <footer className={`flex flex-wrap items-center gap-x-2 gap-y-2 ${full ? "mt-4 border-t border-hairline pt-3" : "mt-2 -ml-3"}`}>
        <LikeButton postId={p.id} count={p.likes} liked={p.liked} />
        {full ? (
          <label htmlFor={`comentario-${p.id}`} className="flex cursor-text items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-ash transition-colors hover:bg-veil hover:text-ink">
            <CommentIcon /> {p.comments} {p.comments === 1 ? "comentario" : "comentarios"}
          </label>
        ) : (
          <Link href={`/post/${p.id}`} scroll={false} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-ash transition-colors hover:bg-veil hover:text-ink">
            <CommentIcon /> {p.comments}
          </Link>
        )}
        {p.commenters.length > 0 && (
          <span className="flex -space-x-1.5">
            {p.commenters.map((c) => (
              <span key={c.id} className="rounded-full ring-2 ring-paper" title={c.name}>
                <Avatar name={c.name} image={c.image} size={24} />
              </span>
            ))}
          </span>
        )}
        {p.lastCommentAt && !full && (
          <Link href={`/post/${p.id}`} scroll={false} className="text-xs font-semibold text-accent">
            Nuevo comentario hace {timeShort(p.lastCommentAt)}
          </Link>
        )}
        <SharePost postId={p.id} iconOnly={!full} />
      </footer>
    </article>
  );
}

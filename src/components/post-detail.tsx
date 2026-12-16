import { asc, eq, sql } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteComment, deletePost, toggleCommentLike, togglePin } from "@/app/(app)/actions";
import { Avatar } from "@/components/avatar";
import { CommentForm } from "@/components/comment-form";
import { PostCard } from "@/components/post-card";
import { db, schema } from "@/db";
import { queryPosts } from "@/lib/feed";
import { requireMember } from "@/lib/session";
import { timeAgo } from "@/lib/time";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Publicación completa con sus comentarios: la usan la página /post/[id] y la ventana del feed. */
export async function PostDetail({ id }: { id: string }) {
  const { user } = await requireMember();
  if (!UUID.test(id)) notFound();

  const [post] = await queryPosts({ me: user.id, where: eq(schema.post.id, id), limit: 1 });
  if (!post) notFound();

  const { comment, user: author } = schema;
  const comments = await db
    .select({
      id: comment.id,
      body: comment.body,
      createdAt: comment.createdAt,
      authorId: author.id,
      authorName: author.name,
      authorImage: author.image,
      authorPoints: author.points,
      likes: sql<number>`(select count(*)::int from comment_like cl where cl.comment_id = ${comment.id})`,
      liked: sql<boolean>`exists(select 1 from comment_like cl where cl.comment_id = ${comment.id} and cl.user_id = ${user.id})`,
    })
    .from(comment)
    .innerJoin(author, eq(author.id, comment.authorId))
    .where(eq(comment.postId, id))
    .orderBy(asc(comment.createdAt));

  const canDeletePost = post.authorId === user.id || user.role === "admin";

  return (
    <>
      <div>
        <PostCard p={post} full />
      </div>

      {canDeletePost && (
        <div className="mt-3 flex gap-2">
          {user.role === "admin" && (
            <form action={togglePin}>
              <input type="hidden" name="postId" value={post.id} />
              <button className="btn btn-ghost !py-1.5">{post.pinned ? "Quitar fijado" : "Fijar"}</button>
            </form>
          )}
          <form action={deletePost}>
            <input type="hidden" name="postId" value={post.id} />
            <button className="btn btn-ghost !py-1.5">Eliminar post</button>
          </form>
        </div>
      )}

      <h2 className="display mt-8 mb-3 text-3xl">
        Comentarios<span className="text-accent">.</span>
      </h2>
      <div className="space-y-3">
        {comments.map((c) => (
          <div key={c.id} className="card flex gap-3 p-4">
            <Avatar name={c.authorName} image={c.authorImage} points={c.authorPoints} size={36} />
            <div className="min-w-0 flex-1">
              <p className="text-sm">
                <Link href={`/u/${c.authorId}`} className="font-semibold hover:text-accent">{c.authorName}</Link>
                <span className="ml-2 text-xs text-hollow">{timeAgo(c.createdAt)}</span>
              </p>
              <p className="mt-1 text-sm break-words whitespace-pre-line">{c.body}</p>
              <div className="mt-2 flex items-center gap-4">
                <form action={toggleCommentLike}>
                  <input type="hidden" name="commentId" value={c.id} />
                  <button className={`text-xs font-semibold ${c.liked ? "text-accent" : "text-ash hover:text-ink"}`}>
                    {c.liked ? "▲" : "△"} {c.likes}
                  </button>
                </form>
                {(c.authorId === user.id || user.role === "admin") && (
                  <form action={deleteComment}>
                    <input type="hidden" name="commentId" value={c.id} />
                    <button className="text-xs text-hollow hover:text-ink">Eliminar</button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ))}
        {comments.length === 0 && <p className="text-sm text-ash">Nadie ha comentado todavía.</p>}
      </div>

      {/* En la ventana la caja queda fija abajo: se comenta sin bajar hasta el último. */}
      <div className="mt-4 in-[dialog]:sticky in-[dialog]:-bottom-3 in-[dialog]:z-10 in-[dialog]:-mx-3 in-[dialog]:-mb-3 in-[dialog]:border-t in-[dialog]:border-hairline in-[dialog]:bg-tint in-[dialog]:p-3 sm:in-[dialog]:-bottom-4 sm:in-[dialog]:-mx-4 sm:in-[dialog]:-mb-4 sm:in-[dialog]:px-4">
        <CommentForm postId={post.id} me={{ name: user.name, image: user.image ?? null, points: user.points }} />
      </div>
    </>
  );
}

import { asc, eq, inArray } from "drizzle-orm";
import { cookies } from "next/headers";
import Link from "next/link";
import { Composer } from "@/components/composer";
import { FeedWelcome } from "@/components/feed-welcome";
import { CommunityCard } from "@/components/community-card";
import { PostCard } from "@/components/post-card";
import { StartVideo } from "@/components/start-video";
import { TopRankingCard } from "@/components/top-ranking-card";
import { db, schema } from "@/db";
import { getCommunity } from "@/lib/community";
import { listEvents } from "@/lib/events";
import { EmptyState, Mobi } from "@/components/mobi";
import { countPosts, myBoardIds, queryPosts } from "@/lib/feed";
import { getLeaderboards } from "@/lib/ranking";
import { eventMoment } from "@/lib/event-moment";
import { START_VIDEO_COOKIE, isNewMember } from "@/lib/start-video";
import { timeUntil } from "@/lib/time";

/** Con más de PAGINATE_OVER publicaciones, el feed se reparte en páginas de PAGE_SIZE. */
const PAGINATE_OVER = 10;
const PAGE_SIZE = 6;

export type FeedUser = { id: string; name: string; image?: string | null; points: number; role: string; createdAt: Date };

/** Feed de la comunidad (para miembros aprobados). `b` es el filtro de board de la URL. */
export async function FeedPage({ user, b, p }: { user: FeedUser; b?: string; p?: string }) {

  const [boards, mine, [nextEvent], community, boardsRank] = await Promise.all([
    db.select().from(schema.board).orderBy(asc(schema.board.position)),
    myBoardIds(user.id),
    listEvents(user.id, "upcoming", 1),
    getCommunity(),
    getLeaderboards(3),
  ]);
  const boardIds = new Set(boards.map((x) => x.id));

  // Por defecto: todos; "mine" (mis boards) o un board concreto con ?b=
  const filter = b && ((b === "mine" && mine.length > 0) || boardIds.has(b)) ? b : "all";
  const where =
    filter === "all"
      ? undefined
      : filter === "mine"
        ? inArray(schema.post.boardId, mine)
        : eq(schema.post.boardId, filter);

  const total = await countPosts(where);
  const paged = total > PAGINATE_OVER;
  const pages = paged ? Math.ceil(total / PAGE_SIZE) : 1;
  const page = Math.min(pages, Math.max(1, Math.trunc(Number(p)) || 1));
  const posts = await queryPosts({
    me: user.id,
    where,
    limit: paged ? PAGE_SIZE : PAGINATE_OVER,
    offset: (page - 1) * PAGE_SIZE,
  });
  const pageHref = (n: number) => {
    const q = new URLSearchParams({ ...(filter !== "all" ? { b: filter } : {}), ...(n > 1 ? { p: String(n) } : {}) }).toString();
    return `/${q ? `?${q}` : ""}#publicaciones`;
  };

  // Solo 3 boards a la vista (más el que estés viendo); el resto va en "Más boards".
  const MAX_BOARDS = 3;
  const visibleIds = new Set(boards.slice(0, MAX_BOARDS).map((x) => x.id));
  if (filter !== "all" && filter !== "mine") visibleIds.add(filter);
  const shownBoards = boards.filter((x) => visibleIds.has(x.id));
  const moreBoards = boards.filter((x) => !visibleIds.has(x.id));

  const pill = (id: string, label: string) => (
    <Link
      key={id}
      href={id === "all" ? "/" : `/?b=${id}`}
      className={`rounded-full border px-3.5 py-1.5 text-sm whitespace-nowrap transition active:scale-95 ${
        filter === id
          ? "border-ink bg-ink text-paper"
          : "border-hairline bg-paper text-ash hover:border-ink hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );

  const showStartVideo = filter === "all" && page === 1 && isNewMember(user.createdAt) && !(await cookies()).has(START_VIDEO_COOKIE);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="min-w-0 space-y-4">
        <div className="lg:hidden">
          <FeedWelcome name={user.name} points={user.points} />
        </div>
        {showStartVideo && <StartVideo />}
        <Composer
          boards={boards}
          defaultBoard={filter !== "all" && filter !== "mine" ? filter : (mine[0] ?? "general")}
          me={{ name: user.name, image: user.image ?? null, points: user.points }}
        />

        {nextEvent && (
          <Link
            href={`/calendario/${nextEvent.id}`}
            className="card flex items-center gap-3 border-accent bg-accent-soft/40 px-4 py-3 text-sm text-ash transition hover:shadow-md"
          >
            <Mobi pose={eventMoment({ startsAt: nextEvent.startsAt, finished: false, going: false, attended: false }).live ? "envivo" : "evento"} size={56} />
            <span>
              <strong className="text-ink">{nextEvent.title}</strong> {timeUntil(nextEvent.startsAt)}
            </span>
          </Link>
        )}

        <div className="flex flex-wrap gap-2">
          {pill("all", "Todos")}
          {mine.length > 0 && pill("mine", "Mis boards")}
          {shownBoards.map((x) => pill(x.id, x.name))}
          {moreBoards.length > 0 && (
            <details key={`mas-${filter}`} className="relative">
              <summary className="cursor-pointer list-none rounded-full border border-dashed border-hairline bg-paper px-3.5 py-1.5 text-sm whitespace-nowrap text-ash hover:border-ink hover:text-ink [&::-webkit-details-marker]:hidden">
                Más boards ({moreBoards.length}) ▾
              </summary>
              <div className="card absolute top-full left-0 z-10 mt-2 flex w-[min(20rem,calc(100vw-2rem))] flex-wrap gap-2 p-3 shadow-lg">
                {moreBoards.map((x) => pill(x.id, x.name))}
              </div>
            </details>
          )}
        </div>

        <div id="publicaciones" className="scroll-mt-32 space-y-4">
          {posts.length === 0 ? (
            <EmptyState pose="escribiendo">Aún no hay publicaciones aquí. ¡Sé el primero en escribir!</EmptyState>
          ) : (
            posts.map((p) => <PostCard key={p.id} p={p} />)
          )}
        </div>

        {paged && (
          <nav aria-label="Páginas de publicaciones" className="flex items-center justify-between gap-2">
            {page > 1 ? (
              <Link href={pageHref(page - 1)} className="btn btn-ghost !py-2">
                ← Anterior
              </Link>
            ) : (
              <span className="btn btn-ghost !py-2 pointer-events-none opacity-40" aria-hidden>
                ← Anterior
              </span>
            )}
            <span className="text-sm text-ash">
              Página {page} de {pages}
            </span>
            {page < pages ? (
              <Link href={pageHref(page + 1)} className="btn btn-primary !py-2">
                Siguiente →
              </Link>
            ) : (
              <span className="btn btn-ghost !py-2 pointer-events-none opacity-40" aria-hidden>
                Siguiente →
              </span>
            )}
          </nav>
        )}
      </div>

      <aside className="hidden space-y-4 lg:block lg:self-start">
        <CommunityCard c={community} isAdmin={user.role === "admin"} />
        <FeedWelcome name={user.name} points={user.points} />
        <TopRankingCard entries={boardsRank.d30} />
      </aside>
    </div>
  );
}

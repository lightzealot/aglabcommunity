import { and, eq, isNull, sql } from "drizzle-orm";
import Link from "next/link";
import { ChatDock } from "@/components/chat-dock";
import { CommunityMascot } from "@/components/community-mascot";
import { BottomNav } from "@/components/bottom-nav";
import { BellIcon, SearchIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { NavTabs } from "@/components/nav-tabs";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { db, schema } from "@/db";
import { unreadChatCount } from "@/lib/chat";
import { touchPresence } from "@/lib/community";
import { totalUnread, unreadByChannel } from "@/lib/community-chat";
import { touchStreak } from "@/lib/streak";

export type ShellUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  points: number;
  role: string;
};

/** Cabecera (búsqueda, campanita, menú y pestañas) + contenido, para miembros aprobados. */
export async function AppShell({ user, children }: { user: ShellUser; children: React.ReactNode }) {
  const { daysAway } = await touchStreak(user.id);

  await touchPresence(user.id);

  const [{ unread }] = await db
    .select({ unread: sql<number>`count(*)::int` })
    .from(schema.notification)
    .where(and(eq(schema.notification.userId, user.id), isNull(schema.notification.readAt)));

  const chatUnread = await unreadChatCount(user.id);
  const roomUnread = totalUnread(await unreadByChannel(user.id));

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-hairline bg-paper">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Logo size={34} withName={false} />
            <span className="display hidden text-2xl sm:inline">
              AG Lab<span className="text-accent">.</span>
            </span>
          </Link>

          <form action="/buscar" className="relative mx-auto min-w-0 max-w-xl flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-hollow" />
            <input
              name="q"
              type="search"
              placeholder="Buscar"
              className="input !rounded-lg !border-transparent !bg-veil !py-2 !pl-10"
              aria-label="Buscar en la comunidad"
            />
          </form>

          <ThemeToggle className="shrink-0 rounded-full p-2 text-ash hover:bg-veil hover:text-ink" />

          <Link
            href="/mensajes"
            className="relative shrink-0 rounded-full p-2 text-ash hover:bg-veil hover:text-ink"
            aria-label={chatUnread > 0 ? `${chatUnread} mensajes sin leer` : "Mensajes"}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            {chatUnread > 0 && (
              <span className="absolute top-0 right-0 min-w-5 rounded-full bg-accent px-1 text-center text-[11px] font-semibold text-white">
                {chatUnread > 99 ? "99+" : chatUnread}
              </span>
            )}
          </Link>

          <Link
            href="/notificaciones"
            className="relative shrink-0 rounded-full p-2 text-ash hover:bg-veil hover:text-ink"
            aria-label={unread > 0 ? `${unread} notificaciones sin leer` : "Notificaciones"}
          >
            <BellIcon size={22} />
            {unread > 0 && (
              <span className="absolute top-0 right-0 min-w-5 rounded-full bg-red-500 px-1 text-center text-[11px] font-semibold text-white">
                {unread > 99 ? "99+" : unread}
              </span>
            )}
          </Link>

          <UserMenu
            user={{
              name: user.name,
              email: user.email,
              image: user.image ?? null,
              points: user.points,
              role: user.role,
            }}
          />
        </div>
        <NavTabs />
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-6 md:pb-6">
        {daysAway >= 3 && (
          <p className="card mb-4 border-accent bg-accent-soft/40 px-4 py-3 text-sm">
            <strong>¡Qué bueno verte de nuevo, {user.name.split(" ")[0]}!</strong>{" "}
            <span className="text-ash">Llevabas {daysAway} días sin conectarte; esto es lo que te perdiste.</span>
          </p>
        )}
        {children}
      </main>
      <BottomNav
        items={[
          { href: "/", label: "Comunidad", icon: "home", also: ["/post"] },
          { href: "/classroom", label: "Cursos", icon: "course" },
          { href: "/recursos", label: "Recursos", icon: "file" },
          { href: "/noticias", label: "Noticias", icon: "news" },
        ]}
        right={{ href: "/perfil", label: "Mi perfil", image: user.image ?? null, name: user.name }}
      />
      <CommunityMascot startUrl="/classroom" resourcesUrl="/recursos" chatUrl="/chat" />
      <ChatDock meId={user.id} initialUnread={roomUnread} />
    </div>
  );
}

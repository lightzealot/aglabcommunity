import { CommunityRoom } from "@/components/community-room";
import { listCommunityMessages } from "@/lib/community-chat";
import { requireMember } from "@/lib/session";

export const metadata = { title: "Chat de la comunidad" };
export const dynamic = "force-dynamic";

export default async function ChatPage() {
  const { user } = await requireMember();
  const messages = await listCommunityMessages();
  return (
    <div className="mx-auto w-full max-w-3xl pb-20 md:pb-0">
      <p className="label mb-1">En vivo</p>
      <h1 className="display text-4xl sm:text-5xl">
        Chat de la comunidad<span className="text-accent">.</span>
      </h1>
      <p className="mt-2 text-sm text-ash">Lo ven todos los miembros. Sé amable y no compartas datos privados.</p>
      <CommunityRoom meId={user.id} isAdmin={user.role === "admin"} initial={messages} />
    </div>
  );
}

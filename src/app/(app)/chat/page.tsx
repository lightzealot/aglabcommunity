import { CommunityRoom } from "@/components/community-room";
import { channelOf } from "@/lib/chat-channels";
import { lastReadAt, roomData } from "@/lib/community-chat";
import { requireMember } from "@/lib/session";

export const metadata = { title: "Chat de la comunidad" };
export const dynamic = "force-dynamic";

export default async function ChatPage({ searchParams }: { searchParams: Promise<{ canal?: string }> }) {
  const { user } = await requireMember();
  const channel = channelOf((await searchParams).canal);
  const [initial, lastRead] = await Promise.all([roomData(user.id, channel.id), lastReadAt(user.id, channel.id)]);
  return (
    <div className="-mx-1 -mt-3 md:mx-0">
      <CommunityRoom
        key={channel.id}
        meId={user.id}
        isAdmin={user.role === "admin"}
        channelId={channel.id}
        initial={initial}
        lastRead={lastRead}
      />
    </div>
  );
}

import { channelOf } from "@/lib/chat-channels";
import { touchPresence } from "@/lib/community";
import { roomData, totalUnread, unreadByChannel } from "@/lib/community-chat";
import { getViewer } from "@/lib/resources";

export const dynamic = "force-dynamic";

const headers = { "cache-control": "no-store" };

/** Datos del chat grupal para la actualización automática. Solo miembros aprobados. `?summary=1` trae solo el contador. */
export async function GET(req: Request) {
  const viewer = await getViewer();
  if (viewer.kind !== "member") return Response.json({ error: "No autorizado" }, { status: 401 });
  const q = new URL(req.url).searchParams;
  if (q.get("summary")) return Response.json({ unread: totalUnread(await unreadByChannel(viewer.user.id)) }, { headers });
  // Quien tiene el chat abierto cuenta como "en línea".
  await touchPresence(viewer.user.id);
  const limit = Math.min(Math.max(Number(q.get("limit")) || 60, 1), 400);
  return Response.json(await roomData(viewer.user.id, channelOf(q.get("channel")).id, limit), { headers });
}

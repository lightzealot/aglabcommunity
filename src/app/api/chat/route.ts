import { listCommunityMessages } from "@/lib/community-chat";
import { getViewer } from "@/lib/resources";

export const dynamic = "force-dynamic";

/** Mensajes del chat grupal para la actualización automática. Solo miembros aprobados. */
export async function GET() {
  const viewer = await getViewer();
  if (viewer.kind !== "member") return Response.json({ error: "No autorizado" }, { status: 401 });
  return Response.json({ messages: await listCommunityMessages() }, { headers: { "cache-control": "no-store" } });
}

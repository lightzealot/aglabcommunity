import { getViewer, listPublishedResources } from "@/lib/resources";

export const dynamic = "force-dynamic";

/** Lista corta (slug y título) de los recursos publicados, para citarlos con # en el chat. Solo miembros. */
export async function GET() {
  const viewer = await getViewer();
  if (viewer.kind !== "member") return Response.json({ error: "No autorizado" }, { status: 401 });
  const list = (await listPublishedResources()).map((r) => ({ slug: r.slug, title: r.title }));
  return Response.json(list, { headers: { "cache-control": "private, max-age=120" } });
}

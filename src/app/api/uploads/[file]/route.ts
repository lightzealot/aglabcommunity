import { readFile } from "node:fs/promises";
import path from "node:path";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getSession } from "@/lib/session";
import { TYPE_BY_EXT, uploadDir } from "@/lib/uploads";

export async function GET(req: Request, ctx: { params: Promise<{ file: string }> }) {
  const { file } = await ctx.params;
  const m = /^[0-9a-f-]{36}\.(jpg|png|webp|gif|m4a|weba|ogg)$/.exec(file);
  if (!m) return new Response("No encontrado", { status: 404 });

  // Las portadas de recursos y cursos publicados son públicas (se ven en páginas abiertas a visitantes).
  const url = `/api/uploads/${file}`;
  const [coverOfResource] = await db
    .select({ id: schema.resource.id })
    .from(schema.resource)
    .where(and(eq(schema.resource.coverUrl, url), eq(schema.resource.published, true)))
    .limit(1);
  const [coverOfCourse] = coverOfResource
    ? []
    : await db
        .select({ id: schema.course.id })
        .from(schema.course)
        .where(and(eq(schema.course.coverUrl, url), eq(schema.course.published, true)))
        .limit(1);
  // Las fotos de perfil se ven en la tarjeta de miembro (también en la pública).
  const [avatarOwner] =
    coverOfResource || coverOfCourse
      ? []
      : await db.select({ id: schema.user.id }).from(schema.user).where(eq(schema.user.image, url)).limit(1);
  const publicCover = coverOfResource ?? coverOfCourse ?? avatarOwner;

  if (!publicCover) {
    const session = await getSession();
    if (!session || session.user.status !== "approved") {
      return new Response("No autorizado", { status: 401 });
    }
  }
  try {
    const data = await readFile(path.join(/*turbopackIgnore: true*/ uploadDir(), file));
    const headers: Record<string, string> = {
      "Content-Type": TYPE_BY_EXT[m[1]],
      "Cache-Control": publicCover ? "public, max-age=86400" : "private, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
    };
    // El iPhone solo reproduce audio si puede pedirlo por partes.
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, data.length - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), data.length - 1) : data.length - 1;
      if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${data.length}` } });
      headers["Content-Range"] = `bytes ${start}-${end}/${data.length}`;
      return new Response(data.subarray(start, end + 1), { status: 206, headers });
    }
    return new Response(data, { headers });
  } catch {
    return new Response("No encontrado", { status: 404 });
  }
}

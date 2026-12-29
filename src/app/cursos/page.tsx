import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { db, schema } from "@/db";
import { getViewer } from "@/lib/resources";
import { abs, orgRef, siteUrl } from "@/lib/site";

const title = "Cursos de inteligencia artificial en español";
const description = "Cursos de IA en español, paso a paso y desde cero, dentro de la comunidad AG Lab. Mira el temario de cada uno.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cursos" },
  openGraph: { title, description, url: "/cursos", images: ["/logo.png"] },
};

// Índice público de cursos; los miembros van a su aula, con su avance.
export default async function CursosPage() {
  if ((await getViewer()).kind === "member") redirect("/classroom");
  const courses = (await db.select().from(schema.course).where(eq(schema.course.published, true)).orderBy(schema.course.position)).filter((c) => c.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url: `${siteUrl()}/cursos`,
          inLanguage: "es",
          publisher: orgRef(),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: abs(`/cursos/${c.slug}`) })),
          },
        }}
      />
      <h1 className="display text-5xl">
        Cursos de IA<span className="text-accent">.</span>
      </h1>
      <p className="mt-2 max-w-prose text-ash">{description}</p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <li key={c.id}>
            <Link href={`/cursos/${c.slug}`} className="card group flex h-full flex-col overflow-hidden transition hover:shadow-md">
              {c.coverUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.coverUrl} alt={c.title} loading="lazy" className="aspect-[16/9] w-full bg-accent-soft object-cover" />
              )}
              <span className="flex flex-1 flex-col p-4">
                <h2 className="text-lg leading-snug font-bold group-hover:text-accent">{c.title}</h2>
                <span className="mt-1 line-clamp-3 text-sm text-ash">{c.description.split("\n")[0]}</span>
                <span className="mt-auto pt-3 text-xs font-semibold text-accent">{c.isPaid ? "De pago" : "Gratis"} · ver el temario</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

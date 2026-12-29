import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { FeedPage } from "@/components/feed-page";
import { JsonLd } from "@/components/json-ld";
import { Landing } from "@/components/landing";
import { PublicShell } from "@/components/public-shell";
import { faqJsonLd } from "@/lib/faq";
import { getLandingData } from "@/lib/landing";
import { getViewer } from "@/lib/resources";
import { siteJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Comunidad de IA en español, gratis · AG Lab" },
  description:
    "Comunidad de inteligencia artificial en español, gratis: prompts listos, guías, cursos desde cero, automatizaciones y una noticia de IA al día. Por Andrés Gómez.",
};

// "/" muestra el feed a los miembros y la página de inicio a todos los demás.
export default async function Home({ searchParams }: { searchParams: Promise<{ b?: string; p?: string }> }) {
  const viewer = await getViewer();

  if (viewer.kind === "member") {
    const { b, p } = await searchParams;
    return (
      <AppShell user={viewer.user}>
        <FeedPage user={viewer.user} b={b} p={p} />
      </AppShell>
    );
  }

  const data = await getLandingData();
  return (
    <PublicShell viewer={viewer}>
      <JsonLd data={[...siteJsonLd(), faqJsonLd()]} />
      <Landing data={data} viewer={viewer} />
    </PublicShell>
  );
}

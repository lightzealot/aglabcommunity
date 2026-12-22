import { Suspense } from "react";
import { LoadingCards } from "@/components/loading-cards";
import { PostDetail } from "@/components/post-detail";
import { PostModal } from "@/components/post-modal";

// Al abrir una publicación desde dentro de la comunidad se muestra encima de la página actual.
// Si se entra directo al enlace (o se recarga), se ve la página completa /post/[id].
export default async function PostModalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <PostModal>
      <Suspense fallback={<LoadingCards count={2} />}>
        <PostDetail id={id} />
      </Suspense>
    </PostModal>
  );
}

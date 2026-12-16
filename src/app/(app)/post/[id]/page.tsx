import Link from "next/link";
import { PostDetail } from "@/components/post-detail";

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <Link href="/" className="mb-3 inline-block text-sm text-ash hover:text-ink">← Volver al feed</Link>
      <PostDetail id={id} />
    </>
  );
}

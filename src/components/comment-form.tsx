"use client";

import { useActionState, useEffect, useRef } from "react";
import { addComment, type FormState } from "@/app/(app)/actions";
import { Avatar } from "@/components/avatar";

type Me = { name: string; image: string | null; points: number };

export function CommentForm({ postId, me }: { postId: string; me: Me }) {
  const [state, action, pending] = useActionState<FormState, FormData>(addComment, {});
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state.ok) return;
    ref.current?.reset();
    // En la ventana, baja para que se vea el comentario recién enviado.
    const box = ref.current?.closest("[data-scroll]");
    box?.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [state]);

  return (
    <form ref={ref} action={action}>
      <input type="hidden" name="postId" value={postId} />
      <div className="flex items-end gap-2">
        <Avatar name={me.name} image={me.image} points={me.points} size={36} />
        <textarea
          id={`comentario-${postId}`}
          name="body"
          required
          rows={1}
          maxLength={2000}
          aria-label="Tu comentario"
          placeholder="Escribe un comentario…"
          className="input field-sizing-content max-h-32 min-w-0 flex-1 resize-none"
        />
        <button className="btn btn-primary !py-2" disabled={pending}>
          {pending ? "Enviando…" : "Enviar"}
        </button>
      </div>
      {state.error && <p className="mt-2 text-sm text-red-600">{state.error}</p>}
    </form>
  );
}

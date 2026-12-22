"use client";

import Link from "next/link";
import { useActionState } from "react";
import { replyToNotice } from "@/app/(app)/notificaciones/actions";

/** Respuesta a un aviso: llega al administrador como mensaje privado. */
export function NoticeReply({ noticeId, to, name }: { noticeId: string; to: string; name: string }) {
  const [state, action, pending] = useActionState(replyToNotice, {});

  if (state.ok)
    return (
      <p className="card mt-4 p-5">
        Enviado. {name} te responde en{" "}
        <Link href={`/mensajes/${to}`} className="font-semibold text-accent underline">
          tus mensajes
        </Link>
        .
      </p>
    );

  return (
    <form action={action} className="card mt-4 p-5">
      <input type="hidden" name="id" value={noticeId} />
      <label className="block font-semibold" htmlFor="respuesta">
        Respóndele a {name}
      </label>
      <p className="text-sm text-ash">Solo {name} lo ve.</p>
      <textarea id="respuesta" name="body" required maxLength={1500} rows={3} defaultValue={state.body} placeholder="Escribe tu respuesta…" className="input mt-3 w-full" />
      {state.error && <p className="mt-2 text-sm text-red-500">{state.error}</p>}
      <button className="btn btn-primary mt-3" disabled={pending}>
        {pending ? "Enviando…" : "Enviar respuesta"}
      </button>
    </form>
  );
}

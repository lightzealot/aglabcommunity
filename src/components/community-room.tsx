"use client";

import Link from "next/link";
import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { deleteCommunityMessage, sendCommunityMessage, type RoomState } from "@/app/(app)/chat/actions";
import { Avatar } from "@/components/avatar";
import type { CommunityMsg } from "@/lib/community-chat";

const hour = (iso: string) => new Date(iso).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });
const dayLabel = (iso: string) => new Date(iso).toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" });

/** Sala de chat de toda la comunidad: se actualiza sola cada 5 s mientras la pestaña está visible. */
export function CommunityRoom({ meId, isAdmin, initial }: { meId: string; isAdmin: boolean; initial: CommunityMsg[] }) {
  const [messages, setMessages] = useState(initial);
  const [state, action, pending] = useActionState<RoomState, FormData>(sendCommunityMessage, {});
  const box = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const stick = useRef(true);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/chat", { cache: "no-store" });
      if (res.ok) setMessages((await res.json()).messages);
    } catch {
      /* sin conexión: se reintenta en la próxima vuelta */
    }
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, 5000);
    return () => clearInterval(t);
  }, [load]);

  useEffect(() => {
    if (!state.ok) return;
    formRef.current?.reset();
    stick.current = true;
    void load();
  }, [state, load]);

  // Baja al último mensaje solo si la persona ya estaba abajo (no interrumpe si está leyendo arriba).
  const lastId = messages.at(-1)?.id;
  useEffect(() => {
    const el = box.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [lastId]);

  async function remove(id: string) {
    if (!window.confirm("¿Borrar este mensaje?")) return;
    await deleteCommunityMessage(id);
    await load();
  }

  return (
    <div className="mt-4">
      <div
        ref={box}
        onScroll={(e) => {
          const el = e.currentTarget;
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
        className="card flex h-[55vh] min-h-72 flex-col gap-1 overflow-y-auto p-4"
      >
        {messages.length === 0 && (
          <p className="my-auto text-center text-sm text-ash">Aún no hay mensajes. Saluda a la comunidad 👋</p>
        )}
        {messages.map((m, i) => {
          const prev = messages[i - 1];
          const newDay = !prev || dayLabel(prev.at) !== dayLabel(m.at);
          const mine = m.authorId === meId;
          const head = newDay || prev?.authorId !== m.authorId;
          return (
            <div key={m.id} className="flex flex-col">
              {newDay && <p className="my-2 text-center text-[11px] tracking-wide text-hollow uppercase">{dayLabel(m.at)}</p>}
              <div className={`group flex items-end gap-2 ${mine ? "justify-end" : "justify-start"} ${head ? "mt-2" : ""}`}>
                {!mine &&
                  (head ? (
                    <Link href={`/u/${m.authorId}`} className="shrink-0 self-start" aria-label={m.name}>
                      <Avatar name={m.name} image={m.image} size={32} />
                    </Link>
                  ) : (
                    <span className="w-8 shrink-0" />
                  ))}
                <div
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-[0.9375rem] break-words whitespace-pre-line ${
                    mine ? "rounded-br-sm bg-accent text-white" : "rounded-bl-sm bg-veil"
                  }`}
                >
                  {!mine && head && (
                    <p className="mb-0.5 text-xs font-semibold text-accent">
                      {m.name}
                      {m.admin && <span className="ml-1.5 rounded-full bg-accent px-1.5 text-[10px] text-white">Admin</span>}
                    </p>
                  )}
                  {m.body}
                  <span className={`mt-0.5 flex justify-end gap-2 text-[10px] ${mine ? "text-white/70" : "text-hollow"}`}>
                    {(mine || isAdmin) && (
                      <button type="button" onClick={() => remove(m.id)} className="underline opacity-70 hover:opacity-100">
                        borrar
                      </button>
                    )}
                    {hour(m.at)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <form ref={formRef} action={action} className="mt-3 flex items-end gap-2">
        <textarea
          name="body"
          required
          rows={1}
          maxLength={1000}
          placeholder="Escribe a toda la comunidad…"
          className="input max-h-32 min-h-11 flex-1 resize-none"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
        />
        <button className="btn btn-primary !rounded-full !py-3" disabled={pending}>
          {pending ? "…" : "Enviar"}
        </button>
      </form>
      {state.error && <p className="mt-2 text-sm text-red-600">{state.error}</p>}
    </div>
  );
}

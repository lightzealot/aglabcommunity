"use client";

import { useIsPhone } from "@/components/use-is-phone";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { markChannelRead, sendCommunityMessage } from "@/app/(app)/chat/actions";
import { Avatar } from "@/components/avatar";
import { jumpTo, onReplyContext, Quote, ReplyBar } from "@/components/chat-reply";
import { Mobi } from "@/components/mobi";
import { useVoiceRecorder, VoiceButton, VoiceStatus } from "@/components/voice-recorder";
import { MentionList, MentionText, useMentions, useResourceIndex } from "@/components/resource-mentions";
import { DEFAULT_CHANNEL, EMOJIS, type CommunityMsg, type RoomData } from "@/lib/chat-channels";

const hour = (iso: string) => new Date(iso).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });

/** Avisa al botón de Mobi cuántos mensajes sin leer hay. */
const setBadge = (n: number) => {
  (window as unknown as { __chatUnread?: number }).__chatUnread = n;
  document.querySelector("community-mascot")?.setAttribute("unread", String(n));
};

/** Chat flotante: vista rápida del canal General para leer y escribir sin salir de la página. */
export function ChatDock({ meId, isAdmin, initialUnread }: { meId: string; isAdmin: boolean; initialUnread: number }) {
  const pathname = usePathname();
  const inChat = pathname.startsWith("/chat");
  const phone = useIsPhone();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<RoomData | null>(null);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);
  const voice = useVoiceRecorder();
  const box = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const resourceIndex = useResourceIndex();
  const mentions = useMentions(text, setText, field, resourceIndex);
  const [replyTo, setReplyTo] = useState<CommunityMsg | null>(null);
  const reply = (m: CommunityMsg) => {
    setReplyTo(m);
    field.current?.focus();
  };

  // El botón "Chat en vivo" de Mobi abre este panel en vez de cambiar de página.
  useEffect(() => {
    const onOpen = (e: Event) => {
      e.preventDefault();
      setOpen((v) => !v);
    };
    document.addEventListener("mascot:chat", onOpen);
    return () => document.removeEventListener("mascot:chat", onOpen);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  // Con el chat abierto se esconde el botón de Mobi para que no tape los mensajes.
  useEffect(() => {
    document.querySelector("community-mascot")?.toggleAttribute("chat-open", open && !inChat);
  }, [open, inChat]);
  // Si el panel se cierra a mitad de una grabación, se apaga el micrófono.
  const { stop: stopVoice } = voice;
  useEffect(() => {
    if (!open || inChat) stopVoice(false);
    // stopVoice solo usa referencias: basta con mirar si el panel sigue a la vista.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, inChat]);
  useEffect(() => setBadge(initialUnread), [initialUnread]);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/chat?channel=${DEFAULT_CHANNEL}&limit=30`, { cache: "no-store" });
      if (res.ok) setData(await res.json());
    } catch {
      /* se reintenta en la próxima vuelta */
    }
  }, []);

  // Abierto: refresca cada 5 s. Cerrado: solo revisa el contador cada 30 s.
  useEffect(() => {
    if (inChat) return;
    const tick = async () => {
      if (document.visibilityState !== "visible") return;
      if (open) return void load();
      try {
        const res = await fetch("/api/chat?summary=1", { cache: "no-store" });
        if (res.ok) setBadge((await res.json()).unread);
      } catch {
        /* sin conexión */
      }
    };
    if (open) void load();
    const t = setInterval(tick, open ? 5000 : 30000);
    return () => clearInterval(t);
  }, [open, inChat, load]);

  const lastId = data?.messages.at(-1)?.id;
  useEffect(() => {
    if (!open) return;
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
    if (!lastId) return;
    void markChannelRead(DEFAULT_CHANNEL).then(() => {
      const rest = Object.entries(data?.unread ?? {}).filter(([c]) => c !== DEFAULT_CHANNEL);
      setBadge(rest.reduce((a, [, n]) => a + n, 0));
    });
    // Solo cuando llega un mensaje nuevo o se abre el panel.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lastId]);

  async function send() {
    const body = text.trim();
    if ((!body && !voice.clip) || sending || voice.recording) return;
    setSending(true);
    setError("");
    const fd = new FormData();
    fd.set("channel", DEFAULT_CHANNEL);
    fd.set("body", body);
    if (voice.clip) fd.set("audio", voice.clip.file);
    if (replyTo) fd.set("replyTo", replyTo.id);
    try {
      const res = await sendCommunityMessage(fd);
      if (res.error) setError(res.error);
      else {
        setText("");
        setReplyTo(null);
        voice.discard();
        setShowEmojis(false);
        await load();
      }
    } catch {
      setError("No se pudo enviar. Revisa tu conexión.");
    }
    setSending(false);
  }

  if (!open || inChat) return null;

  return (
    <section
      role="dialog"
      aria-label="Chat en vivo"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="feed-in fixed right-3 bottom-[calc(12px+env(safe-area-inset-bottom))] left-3 z-[1100] flex h-[min(34rem,calc(100dvh-100px))] flex-col overflow-hidden rounded-2xl border border-hairline bg-paper shadow-2xl sm:left-auto sm:w-[23rem] md:right-[18px] md:bottom-[18px]"
    >
      <header className="flex items-center gap-2 bg-accent px-4 py-3 text-white">
        {/* Un grupo y no la mascota: aquí se habla con otros miembros, no con Mobi. */}
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-accent" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11zM3 19c.5-3 3-4.8 6-4.8s5.500 1.8 6 4.8M16 5.2a3.2 3.2 0 0 1 0 5.800M17.500 14.500c2 .5 3.300 2 3.600 4.500" />
          </svg>
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate font-semibold">Chat comunidad</p>
          <p className="flex items-center gap-1.5 text-xs text-white/80">
            <span className="h-2 w-2 rounded-full bg-[#4ade80]" aria-hidden />
            <span className="truncate">{data ? `${data.online.length} en línea` : "Cargando…"}</span>
          </p>
        </div>
        <Link href="/chat" className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold hover:bg-white/25">
          Ver todo ↗
        </Link>
        <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar chat" className="px-1 text-2xl leading-none">
          ×
        </button>
      </header>

      <div ref={box} className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-3">
        {data && data.messages.length === 0 && (
          <div className="my-auto text-center text-sm text-ash">
            <Mobi pose="respondiendo" size={110} className="mx-auto" />
            <p>Aún no hay mensajes. Saluda a la comunidad 👋</p>
          </div>
        )}
        {data?.messages.map((m) => {
          const mine = m.authorId === meId;
          return (
            <div
              key={m.id}
              id={`dock-${m.id}`}
              onContextMenu={(e) => onReplyContext(e, () => reply(m))}
              className={`flex items-end gap-2 rounded-lg ${mine ? "flex-row-reverse" : ""}`}
            >
              {!mine && <Avatar name={m.name} image={m.image} size={28} />}
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-1.5 text-sm break-words whitespace-pre-line ${
                  mine ? "rounded-br-sm bg-accent text-white" : "rounded-bl-sm bg-veil"
                }`}
              >
                {!mine && (
                  <p className="text-[11px] font-semibold text-accent">
                    {m.name}
                    {m.admin && <span className="ml-1 rounded-full bg-accent px-1.5 text-[9px] text-white">Admin</span>}
                  </p>
                )}
                {m.reply && <Quote reply={m.reply} meId={meId} mine={mine} onClick={() => jumpTo(`dock-${m.reply!.id}`)} />}
                {m.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.imageUrl} alt="Imagen compartida" className="my-1 max-h-40 rounded-lg" />
                )}
                {m.audioUrl && <audio controls preload="metadata" src={m.audioUrl} aria-label={`Mensaje de voz de ${m.name}`} className="my-1 h-10 w-56 max-w-full" />}
                <MentionText text={m.body} index={resourceIndex} mine={mine} />
                <span className={`block text-right text-[10px] ${mine ? "text-white/70" : "text-hollow"}`}>{hour(m.at)}</span>
              </div>
              <button
                type="button"
                onClick={() => reply(m)}
                aria-label={`Responder a ${m.name}`}
                title="Responder (o clic derecho)"
                className="shrink-0 self-center rounded-full p-1 text-sm text-hollow hover:bg-veil hover:text-accent"
              >
                ↩
              </button>
            </div>
          );
        })}
      </div>

      {error && <p className="px-3 pb-1 text-xs text-red-600">{error}</p>}
      {replyTo && (
        <div className="px-2">
          <ReplyBar to={replyTo} meId={meId} onCancel={() => setReplyTo(null)} />
        </div>
      )}
      {isAdmin && (
        <div className="px-2">
          <VoiceStatus voice={voice} />
        </div>
      )}
      {showEmojis && (
        <div className="flex flex-wrap gap-0.5 px-2 pb-1">
          {EMOJIS.map((e) => (
            <button key={e} type="button" onClick={() => setText((t) => (t + e).slice(0, 1000))} className="rounded-md p-1 text-xl hover:bg-veil">
              {e}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
        className="relative flex items-center gap-1 border-t border-hairline p-2"
      >
        <MentionList m={mentions} />
        <button type="button" onClick={() => setShowEmojis((v) => !v)} aria-label="Emojis" aria-expanded={showEmojis} className="shrink-0 rounded-lg p-1.5 text-lg">
          😊
        </button>
        <input
          ref={field}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            mentions.track(e.currentTarget);
          }}
          onSelect={(e) => mentions.track(e.currentTarget)}
          onKeyDown={(e) => {
            mentions.onKeyDown(e);
          }}
          maxLength={1000}
          autoFocus
          placeholder={phone ? "Escribe un mensaje…" : "Escribe… (# para citar un recurso)"}
          aria-label="Mensaje"
          className="input min-w-0 flex-1 !rounded-full !py-2"
        />
        {isAdmin && <VoiceButton voice={voice} />}
        <button className="btn btn-primary shrink-0 !rounded-full !px-3.5 !py-2" disabled={sending || voice.recording || (!text.trim() && !voice.clip)} aria-label="Enviar">
          {sending ? "…" : "➤"}
        </button>
      </form>
    </section>
  );
}

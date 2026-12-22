"use client";

import { useIsPhone } from "@/components/use-is-phone";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  deleteCommunityMessage,
  markChannelRead,
  sendCommunityMessage,
  togglePinCommunityMessage,
} from "@/app/(app)/chat/actions";
import { Avatar } from "@/components/avatar";
import { jumpTo, onReplyContext, Quote, ReplyBar } from "@/components/chat-reply";
import { EmptyState } from "@/components/mobi";
import { MentionList, MentionText, useMentions, useResourceIndex, type ResourceRef } from "@/components/resource-mentions";
import { CHANNELS, channelOf, type CommunityMsg, type OnlinePerson, type RoomData } from "@/lib/chat-channels";

const hour = (iso: string) => new Date(iso).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });
const dayLabel = (iso: string) => new Date(iso).toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" });
const EMOJIS = ["👍", "❤️", "😂", "🔥", "🎉", "👏", "🙌", "🤔", "😍", "😅", "🚀", "💡", "✅", "🙏", "👋", "🤖"];
const groups = [...new Set(CHANNELS.map((c) => c.group))];

/** Convierte los enlaces del texto en enlaces clicables. */
const rich = (text: string, mine: boolean, index: ResourceRef[]) =>
  text.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer nofollow" className={`break-all underline ${mine ? "" : "text-accent"}`}>
        {part}
      </a>
    ) : (
      <MentionText key={i} text={part} index={index} mine={mine} />
    ),
  );

function Online({ people }: { people: OnlinePerson[] }) {
  const sets: [string, OnlinePerson[]][] = [
    ["Equipo", people.filter((p) => p.admin)],
    ["Miembros", people.filter((p) => !p.admin)],
  ];
  return (
    <div className="space-y-4">
      {sets.map(([title, list]) =>
        list.length ? (
          <div key={title}>
            <p className="mb-1.5 text-xs font-semibold text-hollow">
              {title} · {list.length}
            </p>
            <ul className="space-y-0.5">
              {list.map((p) => (
                <li key={p.id}>
                  <Link href={`/u/${p.id}`} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-sm hover:bg-veil">
                    <span className="relative">
                      <Avatar name={p.name} image={p.image} size={30} />
                      <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-paper bg-[#22c55e]" />
                    </span>
                    <span className="truncate">{p.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null,
      )}
    </div>
  );
}

/** Chat completo: canales a la izquierda, conversación al centro y quién está en línea a la derecha. */
export function CommunityRoom({
  meId,
  isAdmin,
  channelId,
  initial,
  lastRead,
}: {
  meId: string;
  isAdmin: boolean;
  channelId: string;
  initial: RoomData;
  lastRead: string | null;
}) {
  const channel = channelOf(channelId);
  const canWrite = !channel.locked || isAdmin;
  const phone = useIsPhone();
  const [data, setData] = useState(initial);
  const [limit, setLimit] = useState(60);
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  const [showPeople, setShowPeople] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const [away, setAway] = useState(false);
  const resourceIndex = useResourceIndex();
  const field = useRef<HTMLTextAreaElement>(null);
  const mentions = useMentions(text, setText, field, resourceIndex);
  const [replyTo, setReplyTo] = useState<CommunityMsg | null>(null);
  const reply = (m: CommunityMsg) => {
    if (!canWrite) return;
    setReplyTo(m);
    field.current?.focus();
  };
  const box = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const stick = useRef(true);
  const chip = useRef<HTMLAnchorElement>(null);

  // En el celular los canales van en una fila deslizable: deja a la vista el que está abierto.
  useEffect(() => {
    const el = chip.current;
    if (el?.parentElement) el.parentElement.scrollLeft = el.offsetLeft - 48;
  }, [channel.id]);

  // "Nuevos": primer mensaje ajeno posterior a lo último que leí al entrar (se calcula una sola vez).
  const [firstNew] = useState(() => {
    const since = lastRead ?? new Date(Date.now() - 3 * 86_400_000).toISOString();
    return initial.messages.find((m) => m.authorId !== meId && m.at > since)?.id;
  });

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/chat?channel=${channel.id}&limit=${limit}`, { cache: "no-store" });
      if (res.ok) setData(await res.json());
    } catch {
      /* sin conexión: se reintenta en la próxima vuelta */
    }
  }, [channel.id, limit]);

  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, 5000);
    return () => clearInterval(t);
  }, [load]);

  useEffect(() => {
    if (limit > 60) void load();
  }, [limit, load]);

  const lastId = data.messages.at(-1)?.id;
  useEffect(() => {
    void markChannelRead(channel.id);
  }, [channel.id, lastId]);

  // Baja al último mensaje solo si la persona ya estaba abajo.
  useLayoutEffect(() => {
    const el = box.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [lastId]);

  const toBottom = () => {
    const el = box.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  };

  async function send() {
    const body = text.trim();
    if ((!body && !file) || sending) return;
    setSending(true);
    setError("");
    const fd = new FormData();
    fd.set("channel", channel.id);
    fd.set("body", body);
    if (replyTo) fd.set("replyTo", replyTo.id);
    if (file) fd.set("image", file);
    try {
      const res = await sendCommunityMessage(fd);
      if (res.error) setError(res.error);
      else {
        setText("");
        setFile(null);
        setReplyTo(null);
        if (fileInput.current) fileInput.current.value = "";
        stick.current = true;
        await load();
      }
    } catch {
      setError("No se pudo enviar. Revisa tu conexión.");
    }
    setSending(false);
  }

  async function remove(id: string) {
    if (!window.confirm("¿Borrar este mensaje?")) return;
    await deleteCommunityMessage(id);
    await load();
  }

  async function pin(id: string) {
    await togglePinCommunityMessage(id);
    await load();
  }

  const q = query?.trim().toLowerCase() ?? "";
  const shown = q ? data.messages.filter((m) => `${m.name} ${m.body}`.toLowerCase().includes(q)) : data.messages;
  const unreadOf = (id: string) => (id === channel.id ? 0 : (data.unread[id] ?? 0));
  const badge = (n: number) =>
    n > 0 && (
      <span className="ml-auto min-w-5 rounded-full bg-accent px-1.5 text-center text-[11px] leading-5 font-semibold text-white">
        {n > 99 ? "99+" : n}
      </span>
    );

  return (
    <div className="card flex h-[calc(100dvh-165px)] min-h-[28rem] overflow-hidden !p-0">
      {/* Canales */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-hairline bg-sidebar lg:flex">
        <p className="label border-b border-hairline px-4 py-4 !text-ash">Canales</p>
        <nav className="flex-1 overflow-y-auto p-2" aria-label="Canales del chat">
          {groups.map((g) => (
            <div key={g} className="mb-3">
              <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-hollow uppercase">{g}</p>
              {CHANNELS.filter((c) => c.group === g).map((c) => {
                const on = c.id === channel.id;
                const n = unreadOf(c.id);
                return (
                  <Link
                    key={c.id}
                    href={`/chat?canal=${c.id}`}
                    aria-current={on ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-lg border-l-[3px] px-2.5 py-2 text-sm ${
                      on ? "border-accent bg-accent-soft font-semibold text-accent" : `border-transparent hover:bg-veil ${n ? "font-semibold" : "text-ash"}`
                    }`}
                  >
                    <span className="w-5 text-center" aria-hidden>{c.icon}</span>
                    <span className="truncate">{c.name}</span>
                    {c.locked && <span className="text-[11px] opacity-60" title="Solo publica el equipo">🔒</span>}
                    {badge(n)}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="border-t border-hairline p-3">
          <p className="mb-2 text-xs text-ash">Redes oficiales</p>
          <div className="flex gap-2">
            <a href="https://instagram.com/andresgomez.ia" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg bg-veil hover:text-accent">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
              </svg>
            </a>
            <a href="https://andresgomez.store" target="_blank" rel="noopener noreferrer" aria-label="Sitio web" className="flex h-9 w-9 items-center justify-center rounded-lg bg-veil hover:text-accent">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
              </svg>
            </a>
          </div>
        </div>
      </aside>

      {/* Conversación */}
      <section className="relative flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-hairline px-3 py-2.5 sm:px-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft font-bold text-accent" aria-hidden>
            {channel.icon}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <h1 className="truncate font-semibold">{channel.name}</h1>
            <p className="truncate text-xs text-ash">{channel.description}</p>
          </div>
          <span className="hidden shrink-0 -space-x-2 sm:flex">
            {data.online.slice(0, 4).map((p) => (
              <span key={p.id} className="rounded-full ring-2 ring-paper">
                <Avatar name={p.name} image={p.image} size={26} />
              </span>
            ))}
          </span>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-veil px-2.5 py-1 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            {data.online.length}
            <span className="hidden sm:inline">en línea</span>
          </span>
          <button type="button" onClick={() => setQuery(query === null ? "" : null)} aria-label="Buscar en el canal" aria-pressed={query !== null} className="rounded-lg p-1.5 text-ash hover:bg-veil">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
          <button type="button" onClick={() => setShowPeople((v) => !v)} aria-label="Ver quién está en línea" aria-pressed={showPeople} className="rounded-lg p-1.5 text-ash hover:bg-veil xl:hidden">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <circle cx="9" cy="8" r="3.2" />
              <path d="M3 19c.5-3 3-4.8 6-4.8s5.500 1.8 6 4.8M16 5.2a3.2 3.2 0 0 1 0 5.800M17.500 14.500c2 .5 3.300 2 3.600 4.500" />
            </svg>
          </button>
        </header>

        {/* Canales en pantallas pequeñas */}
        <nav className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-hairline px-3 py-2 lg:hidden" aria-label="Canales del chat">
          {CHANNELS.map((c) => (
            <Link
              key={c.id}
              ref={c.id === channel.id ? chip : undefined}
              href={`/chat?canal=${c.id}`}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                c.id === channel.id ? "border-accent bg-accent text-white" : "border-hairline text-ash"
              }`}
            >
              {c.name}
              {badge(unreadOf(c.id))}
            </Link>
          ))}
        </nav>

        {query !== null && (
          <div className="border-b border-hairline p-2">
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar en los mensajes cargados…" aria-label="Buscar" className="input !py-2 text-sm" />
          </div>
        )}

        {data.pinned && (
          <div className="mx-3 mt-2 flex items-start gap-2 rounded-lg bg-accent-soft px-3 py-2 text-sm">
            <span aria-hidden>📌</span>
            <p className="line-clamp-2 min-w-0 flex-1 break-words">
              <strong className="text-accent">Fijado · </strong>
              {data.pinned.body || "Imagen fijada"}
            </p>
            {isAdmin && (
              <button type="button" onClick={() => pin(data.pinned!.id)} className="shrink-0 text-xs text-ash underline">
                Quitar
              </button>
            )}
          </div>
        )}

        <div
          ref={box}
          onScroll={(e) => {
            const el = e.currentTarget;
            const far = el.scrollHeight - el.scrollTop - el.clientHeight > 120;
            stick.current = !far;
            setAway(far);
          }}
          className="flex-1 overflow-y-auto px-3 py-2 sm:px-4"
        >
          {data.hasMore && !q && (
            <div className="py-2 text-center">
              <button
                type="button"
                onClick={() => {
                  stick.current = false;
                  setLimit((n) => n + 60);
                }}
                className="btn btn-ghost !py-1.5 text-sm"
              >
                Cargar mensajes anteriores
              </button>
            </div>
          )}
          {shown.length === 0 && (
            <div className="py-8">
              <EmptyState pose={q ? "pensando" : canWrite ? "respondiendo" : "leyendo"} bare>
                {q ? "No hay mensajes que coincidan." : canWrite ? (channel.empty ?? "Aún no hay mensajes. Saluda a la comunidad 👋") : "Pronto habrá novedades aquí."}
              </EmptyState>
            </div>
          )}
          {shown.map((m: CommunityMsg, i) => {
            const prev = shown[i - 1];
            const newDay = !prev || dayLabel(prev.at) !== dayLabel(m.at);
            const isFirstNew = !q && m.id === firstNew;
            const head = newDay || isFirstNew || prev?.authorId !== m.authorId;
            return (
              <Fragment key={m.id}>
                {newDay && <p className="my-3 text-center text-[11px] tracking-wide text-hollow uppercase">{dayLabel(m.at)}</p>}
                {isFirstNew && (
                  <div className="my-2 flex items-center gap-3 text-[11px] font-semibold tracking-wider text-red-600 uppercase">
                    <span className="h-px flex-1 bg-red-300" />
                    Nuevos
                    <span className="h-px flex-1 bg-red-300" />
                  </div>
                )}
                <div
                  id={`msg-${m.id}`}
                  onContextMenu={canWrite ? (e) => onReplyContext(e, () => reply(m)) : undefined}
                  className={`group flex gap-3 rounded-lg px-1 py-0.5 hover:bg-veil ${head ? "mt-2.5" : ""} ${m.reply?.authorId === meId && m.authorId !== meId ? "bg-accent-soft/60" : ""}`}
                >
                  <div className="w-9 shrink-0">
                    {head && (
                      <Link href={`/u/${m.authorId}`} aria-label={m.name}>
                        <Avatar name={m.name} image={m.image} size={36} />
                      </Link>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    {head && (
                      <p className="flex flex-wrap items-center gap-x-2 text-sm">
                        <Link href={`/u/${m.authorId}`} className="font-semibold text-accent">{m.authorId === meId ? "Tú" : m.name}</Link>
                        {m.admin && <span className="rounded bg-accent px-1.5 py-px text-[10px] font-semibold text-white">Admin</span>}
                        <span className="text-xs text-hollow">{hour(m.at)}</span>
                      </p>
                    )}
                    {m.reply && <Quote reply={m.reply} meId={meId} onClick={() => jumpTo(`msg-${m.reply!.id}`)} />}
                    {m.imageUrl && (
                      <a href={m.imageUrl} target="_blank" rel="noopener noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.imageUrl} alt="Imagen compartida" loading="lazy" className="mt-1 max-h-72 max-w-full rounded-lg border border-hairline" />
                      </a>
                    )}
                    {m.body && <p className="text-[0.9375rem] break-words whitespace-pre-line">{rich(m.body, false, resourceIndex)}</p>}
                  </div>
                  {(canWrite || isAdmin || m.authorId === meId) && (
                    <div className="flex shrink-0 items-start gap-2 text-xs text-hollow opacity-60 md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100">
                      {canWrite && (
                        <button type="button" onClick={() => reply(m)} title="Responder (o clic derecho)" className="font-semibold hover:text-accent">
                          ↩ <span className="hidden sm:inline">Responder</span>
                          <span className="sr-only sm:hidden">Responder</span>
                        </button>
                      )}
                      {isAdmin && (
                        <button type="button" onClick={() => pin(m.id)} title={m.pinned ? "Quitar fijado" : "Fijar"} aria-label={m.pinned ? "Quitar fijado" : "Fijar mensaje"}>
                          📌
                        </button>
                      )}
                      {(isAdmin || m.authorId === meId) && (
                        <button type="button" onClick={() => remove(m.id)} className="hover:text-red-600">Borrar</button>
                      )}
                    </div>
                  )}
                </div>
              </Fragment>
            );
          })}
        </div>

        {away && (
          <button type="button" onClick={toBottom} className="absolute bottom-24 left-1/2 -translate-x-1/2 rounded-full border border-hairline bg-paper px-4 py-1.5 text-sm font-semibold text-accent shadow-lg">
            ↓ Ir al más reciente
          </button>
        )}

        <div className="border-t border-hairline p-2 sm:p-3">
          {error && <p className="mb-1.5 text-sm text-red-600">{error}</p>}
          {replyTo && <ReplyBar to={replyTo} meId={meId} onCancel={() => setReplyTo(null)} />}
          {file && (
            <p className="mb-1.5 flex items-center gap-2 text-sm text-ash">
              🖼 <span className="truncate">{file.name}</span>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  if (fileInput.current) fileInput.current.value = "";
                }}
                className="text-red-600 underline"
              >
                quitar
              </button>
            </p>
          )}
          {showEmojis && (
            <div className="mb-2 flex flex-wrap gap-1">
              {EMOJIS.map((e) => (
                <button key={e} type="button" onClick={() => setText((t) => (t + e).slice(0, 1000))} className="rounded-md p-1 text-xl hover:bg-veil">
                  {e}
                </button>
              ))}
            </div>
          )}
          {canWrite ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send();
              }}
              className="relative flex items-end gap-1 rounded-xl bg-veil p-1.5"
            >
              <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              <button type="button" onClick={() => fileInput.current?.click()} aria-label="Adjuntar imagen" className="rounded-lg p-2 text-ash hover:text-ink">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m21 11-8.5 8.500a5 5 0 0 1-7-7L14 4a3.300 3.300 0 0 1 4.700 4.700l-8.500 8.500a1.700 1.700 0 0 1-2.400-2.400L15.500 7" />
                </svg>
              </button>
              <button type="button" onClick={() => setShowEmojis((v) => !v)} aria-label="Emojis" aria-expanded={showEmojis} className="rounded-lg p-1.5 text-lg">
                😊
              </button>
              <MentionList m={mentions} />
              <textarea
                ref={field}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  mentions.track(e.currentTarget);
                }}
                onSelect={(e) => mentions.track(e.currentTarget)}
                rows={1}
                maxLength={1000}
                placeholder={channel.placeholder ?? (phone ? "Escribe un mensaje…" : `Escribe en ${channel.name}… (# para citar un recurso)`)}
                aria-label="Mensaje"
                className="max-h-32 min-h-9 min-w-0 flex-1 resize-none bg-transparent px-2 py-2 text-[0.9375rem] outline-none"
                onKeyDown={(e) => {
                  if (mentions.onKeyDown(e)) return;
                  if (e.key === "Escape") setReplyTo(null);
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void send();
                  }
                }}
              />
              <button className="btn btn-primary !px-3.5 !py-2" disabled={sending || (!text.trim() && !file)} aria-label="Enviar">
                {sending ? "…" : "➤"}
              </button>
            </form>
          ) : (
            <p className="rounded-xl bg-veil px-3 py-3 text-center text-sm text-ash">🔒 En este canal solo publica el equipo.</p>
          )}
        </div>

        {showPeople && (
          <div className="absolute top-14 right-2 z-10 max-h-[70%] w-60 overflow-y-auto rounded-xl border border-hairline bg-paper p-3 shadow-2xl xl:hidden">
            <p className="label mb-2 !text-ash">En línea · {data.online.length}</p>
            <Online people={data.online} />
          </div>
        )}
      </section>

      {/* En línea */}
      <aside className="hidden w-56 shrink-0 flex-col border-l border-hairline bg-sidebar xl:flex">
        <p className="label border-b border-hairline px-4 py-4 !text-ash">En línea · {data.online.length}</p>
        <div className="flex-1 overflow-y-auto p-3">
          <Online people={data.online} />
        </div>
      </aside>
    </div>
  );
}

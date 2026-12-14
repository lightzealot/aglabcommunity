"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { shareToCommunity } from "@/app/compartir/actions";

const TEXT = {
  es: { share: "Compartir", inside: "En la comunidad", comment: "Añade un comentario (opcional)", feed: "Publicar en el inicio", chat: "Enviar al chat", outside: "Fuera de la comunidad", copy: "Copiar enlace", copied: "Enlace copiado ✓", more: "Otras apps", done: "Compartido ✓", see: "Ver" },
  en: { share: "Share", inside: "In the community", comment: "Add a comment (optional)", feed: "Post to the feed", chat: "Send to the chat", outside: "Outside the community", copy: "Copy link", copied: "Link copied ✓", more: "Other apps", done: "Shared ✓", see: "View" },
  pt: { share: "Compartilhar", inside: "Na comunidade", comment: "Adicione um comentário (opcional)", feed: "Publicar no início", chat: "Enviar ao chat", outside: "Fora da comunidade", copy: "Copiar link", copied: "Link copiado ✓", more: "Outros apps", done: "Compartilhado ✓", see: "Ver" },
};

/** Botón "Compartir" de recursos y noticias: dentro de la comunidad (solo miembros) y hacia fuera. */
export function ShareMenu({
  kind,
  itemKey,
  path,
  title,
  member,
  lang = "es",
}: {
  kind: "recurso" | "noticia";
  itemKey: string;
  path: string;
  title: string;
  member: boolean;
  lang?: keyof typeof TEXT;
}) {
  const t = TEXT[lang];
  const ref = useRef<HTMLDetailsElement>(null);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(path);
  const [canNative, setCanNative] = useState(false);

  useEffect(() => {
    setUrl(new URL(path, window.location.origin).toString());
    setCanNative(!!navigator.share);
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) ref.current.removeAttribute("open");
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [path]);

  async function inside(where: "inicio" | "chat") {
    setBusy(true);
    setError("");
    try {
      const res = await shareToCommunity({ kind, key: itemKey, where, comment });
      if (res.error) setError(res.error);
      else {
        setDone(res.href ?? "/");
        setComment("");
      }
    } catch {
      setError("No se pudo compartir. Revisa tu conexión.");
    }
    setBusy(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(url);
    }
  }

  const option = "block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-veil";

  return (
    <details ref={ref} className="relative inline-block" onToggle={() => ref.current?.open && setDone("")}>
      <summary className="btn btn-ghost !py-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" />
        </svg>
        {t.share}
      </summary>
      <div className="card fixed inset-x-3 bottom-3 z-[1100] max-h-[80dvh] overflow-y-auto p-2 text-left font-normal shadow-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:z-40 sm:mt-2 sm:w-72">
        {member && (
          <div className="mb-1 border-b border-hairline pb-2">
            <p className="label px-2 py-1 !text-ash">{t.inside}</p>
            {done ? (
              <p className="px-3 py-2 text-sm" role="status">
                {t.done}{" "}
                <Link href={done} className="font-semibold text-accent underline">
                  {t.see}
                </Link>
              </p>
            ) : (
              <>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={2}
                  maxLength={500}
                  placeholder={t.comment}
                  aria-label={t.comment}
                  className="input mb-1 text-sm"
                />
                <button type="button" disabled={busy} onClick={() => inside("inicio")} className={option}>
                  📝 {t.feed}
                </button>
                <button type="button" disabled={busy} onClick={() => inside("chat")} className={option}>
                  💬 {t.chat}
                </button>
              </>
            )}
          </div>
        )}
        <p className="label px-2 py-1 !text-ash">{t.outside}</p>
        <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" className={option}>
          🟢 WhatsApp
        </a>
        <button type="button" onClick={copy} className={option}>
          🔗 {copied ? t.copied : t.copy}
        </button>
        {canNative && (
          <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})} className={option}>
            📤 {t.more}
          </button>
        )}
        {error && <p className="px-3 py-1 text-xs break-all text-red-600">{error}</p>}
      </div>
    </details>
  );
}

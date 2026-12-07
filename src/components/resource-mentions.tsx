"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useState, type KeyboardEvent, type RefObject } from "react";

export type ResourceRef = { slug: string; title: string };

let cache: Promise<ResourceRef[]> | null = null;

/** Lista de recursos publicados (una sola descarga por visita) para citarlos en el chat con #. */
export function useResourceIndex() {
  const [list, setList] = useState<ResourceRef[]>([]);
  useEffect(() => {
    cache ??= fetch("/api/resources-lite")
      .then((r) => (r.ok ? (r.json() as Promise<ResourceRef[]>) : []))
      .catch(() => {
        cache = null;
        return [] as ResourceRef[];
      });
    let live = true;
    void cache.then((l) => live && setList(l));
    return () => {
      live = false;
    };
  }, []);
  return list;
}

const plain = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const TOKEN = /(^|\s)#([\p{L}\p{N}-]{0,60})$/u;

/** Autocompletado al escribir "#": sugiere recursos y pone `#slug` en el mensaje. */
export function useMentions(
  text: string,
  setText: (v: string) => void,
  field: RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  index: ResourceRef[],
  max = 1000,
) {
  const [caret, setCaret] = useState(0);
  const [selected, setSelected] = useState({ q: "", i: 0 });
  const [closedFor, setClosedFor] = useState<string | null>(null);

  const before = text.slice(0, caret);
  const token = TOKEN.exec(before);
  const query = token ? plain(token[2]) : null;

  const options = useMemo(() => {
    if (query === null) return [];
    const hits = index.filter((r) => !query || plain(`${r.title} ${r.slug}`).includes(query));
    return hits.slice(0, 6);
  }, [index, query]);

  const open = closedFor !== query && options.length > 0;
  // La selección y el cierre valen solo para el texto actual tras el "#": al seguir escribiendo se reinician.
  const active = selected.q === query ? Math.min(selected.i, Math.max(options.length - 1, 0)) : 0;
  const setActive = (i: number | ((a: number) => number)) =>
    setSelected({ q: query ?? "", i: typeof i === "function" ? i(active) : i });

  function pick(r: ResourceRef) {
    if (!token) return;
    const head = before.slice(0, before.length - token[2].length - 1) + `#${r.slug} `;
    const next = (head + text.slice(caret)).slice(0, max);
    setText(next);
    requestAnimationFrame(() => {
      const el = field.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(head.length, head.length);
      setCaret(head.length);
    });
  }

  /** Devuelve true si la tecla era para el selector (el formulario no debe enviar). */
  function onKeyDown(e: KeyboardEvent): boolean {
    if (!open) return false;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
      return true;
    }
    if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      pick(options[active] ?? options[0]);
      return true;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      setClosedFor(query);
      return true;
    }
    return false;
  }

  const track = (el: HTMLInputElement | HTMLTextAreaElement) => setCaret(el.selectionStart ?? el.value.length);
  return { open, options, active, setActive, pick, onKeyDown, track };
}

/** Lista flotante de sugerencias; el contenedor debe ser `relative`. */
export function MentionList({ m }: { m: ReturnType<typeof useMentions> }) {
  if (!m.open) return null;
  return (
    <ul
      role="listbox"
      aria-label="Recursos de la comunidad"
      className="absolute right-0 bottom-full left-0 z-20 mb-2 max-h-64 overflow-y-auto rounded-xl border border-hairline bg-paper p-1 shadow-2xl"
    >
      <li className="px-3 pt-1.5 pb-1 text-[11px] font-semibold tracking-wider text-hollow uppercase">Recursos · elige uno</li>
      {m.options.map((r, i) => (
        <li key={r.slug} role="option" aria-selected={i === m.active}>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              m.pick(r);
            }}
            onMouseEnter={() => m.setActive(i)}
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${i === m.active ? "bg-accent-soft text-accent" : "hover:bg-veil"}`}
          >
            <span aria-hidden>📄</span>
            <span className="min-w-0 flex-1 truncate font-semibold">{r.title}</span>
            <span className="hidden shrink-0 text-xs text-hollow sm:inline">#{r.slug.length > 22 ? `${r.slug.slice(0, 22)}…` : r.slug}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Texto de un mensaje: los #recurso conocidos se convierten en un enlace al recurso. */
export function MentionText({ text, index, mine = false }: { text: string; index: ResourceRef[]; mine?: boolean }) {
  const bySlug = new Map(index.map((r) => [r.slug, r.title]));
  const out: React.ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(/(^|[\s(])#([a-z0-9][a-z0-9-]*)/g)) {
    const title = bySlug.get(m[2]);
    if (!title) continue;
    const start = (m.index ?? 0) + m[1].length;
    out.push(<Fragment key={`t${n}`}>{text.slice(last, start)}</Fragment>);
    out.push(
      <Link
        key={`r${n}`}
        href={`/recursos/${m[2]}`}
        title={`Abrir el recurso: ${title}`}
        className={`mx-0.5 inline-flex max-w-full items-center gap-1 rounded-md px-1.5 py-0.5 align-baseline text-[0.9em] font-semibold no-underline ${
          mine ? "bg-white/20 text-white" : "bg-accent-soft text-accent"
        }`}
      >
        <span aria-hidden>📄</span>
        <span className="truncate">{title}</span>
      </Link>,
    );
    last = start + m[2].length + 1;
    n++;
  }
  out.push(<Fragment key="end">{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

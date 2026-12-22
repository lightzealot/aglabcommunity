"use client";

import { useEffect, useRef, useState } from "react";
import { SearchIcon } from "@/components/icons";

const FIELD = "input !rounded-lg !border-transparent !bg-veil !py-2 !pl-10";

/** Buscador de la cabecera: caja completa en computador y, en el celular, una lupa que la abre a todo lo ancho. */
export function HeaderSearch() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <>
      <form action="/buscar" role="search" className="relative mx-auto hidden min-w-0 max-w-xl flex-1 sm:block">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-hollow" />
        <input name="q" type="search" placeholder="Buscar" className={FIELD} aria-label="Buscar en la comunidad" />
      </form>

      <button
        ref={button}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buscar en la comunidad"
        aria-expanded={open}
        className="ml-auto shrink-0 rounded-full p-2 text-ash hover:bg-veil hover:text-ink sm:hidden"
      >
        <SearchIcon size={22} />
      </button>

      {open && (
        <form
          ref={bar}
          action="/buscar"
          role="search"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          className="absolute inset-0 z-10 flex items-center gap-1 bg-paper px-4 sm:hidden"
        >
          <div className="relative min-w-0 flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-hollow" />
            {/* 16 px: con menos, el iPhone acerca la página al escribir. */}
            <input
              name="q"
              type="search"
              required
              autoFocus
              enterKeyHint="search"
              placeholder="Cursos, recursos, personas…"
              className={`${FIELD} !text-base`}
              aria-label="Buscar en la comunidad"
            />
          </div>
          <button type="button" onClick={close} aria-label="Cerrar el buscador" className="shrink-0 rounded-full p-2.5 text-lg leading-none text-ash hover:bg-veil hover:text-ink">
            ✕
          </button>
        </form>
      )}
    </>
  );
}

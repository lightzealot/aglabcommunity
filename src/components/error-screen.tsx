"use client";

import { useEffect } from "react";
import { Mobi } from "@/components/mobi";

/** Pantalla de error con Mobi. Recarga completa: también arregla las pestañas abiertas antes de una actualización. */
export function ErrorScreen({ error }: { error: unknown }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <Mobi pose="pensando" size={180} />
      <h1 className="display mt-4 text-5xl">
        Algo se enredó<span className="text-accent">.</span>
      </h1>
      <p className="mt-3 max-w-sm text-ash">No pudimos cargar esta página. Inténtalo de nuevo; si sigue igual, vuelve en unos minutos.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">
          Reintentar
        </button>
        {/* Enlace normal a propósito: carga la página desde cero. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="btn btn-ghost">
          Volver al inicio
        </a>
      </div>
    </div>
  );
}

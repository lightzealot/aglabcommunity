"use client";

import { useRef, useState } from "react";
import { Mobi } from "@/components/mobi";
import { START_VIDEO_COOKIE } from "@/lib/start-video";

const SRC = "/mascota/assets/como-empezar.mp4?v=1";
const POSTER = "/mascota/assets/como-empezar.webp?v=1";

/** Tarjeta pequeña para miembros nuevos: abre el video "Cómo empezar" encima del feed. */
export function StartVideo() {
  const [closed, setClosed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  if (closed) return null;

  const play = () => {
    dialog.current?.showModal();
    // Lo pide un toque de la persona, así que el navegador deja sonar la voz.
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {}); // si no arranca solo, queda el botón ▶
  };
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const dismiss = () => {
    document.cookie = `${START_VIDEO_COOKIE}=1; path=/; max-age=31536000; samesite=lax`;
    setClosed(true);
  };

  return (
    <section className="card feed-in flex items-center gap-1 p-2 pr-1" aria-label="Cómo empezar">
      <button type="button" onClick={play} className="group flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left">
        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-accent-soft">
          <Mobi pose="hola" size={64} />
          <span className="absolute right-1 bottom-1 grid h-6 w-6 place-items-center rounded-full bg-accent pl-0.5 text-[10px] text-white transition group-hover:scale-110" aria-hidden>
            ▶
          </span>
        </span>
        <span className="min-w-0">
          <strong className="block text-sm text-ink">Cómo empezar en 4 pasos</strong>
          <span className="block text-xs text-ash">Mobi te lo muestra en 21 segundos</span>
        </span>
      </button>
      <button type="button" onClick={dismiss} aria-label="No mostrar más" className="grid h-11 w-11 shrink-0 place-items-center text-lg text-hollow hover:text-ink">
        ×
      </button>

      <dialog
        ref={dialog}
        aria-label="Video: cómo empezar en la comunidad"
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(92vw,26rem,calc(80dvh*0.8))] overflow-visible bg-transparent p-0 backdrop:bg-black/70"
      >
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Cerrar video" className="absolute -top-12 right-0 grid h-11 w-11 place-items-center rounded-full bg-black/50 text-2xl text-white">
          ×
        </button>
        {/* Sin la barra del navegador: taparía los subtítulos. Un toque pausa y otro continúa (o repite al final). */}
        <button type="button" onClick={toggle} aria-label={playing ? "Pausar video" : "Reproducir video"} className="relative block w-full">
          <video
            ref={video}
            src={SRC}
            poster={POSTER}
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="block aspect-[4/5] w-full rounded-2xl bg-accent-soft"
          />
          {!playing && (
            <span className="absolute inset-0 grid place-items-center" aria-hidden>
              <span className="grid h-16 w-16 place-items-center rounded-full bg-black/65 pl-1 text-2xl text-white">▶</span>
            </span>
          )}
        </button>
      </dialog>
    </section>
  );
}

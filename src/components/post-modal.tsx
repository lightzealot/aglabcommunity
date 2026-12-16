"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/** Ventana sobre el feed. Se cierra con la X, Esc, tocando fuera o con "atrás". */
export function PostModal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  // Si desde la ventana se navega a otra parte (un perfil, el inicio), se quita.
  const open = usePathname().startsWith("/post/");
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!open || !d) return;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={ref}
      aria-label="Publicación"
      onCancel={(e) => {
        e.preventDefault();
        router.back();
      }}
      onClick={(e) => {
        if (e.target === ref.current) router.back();
      }}
      className="m-auto h-dvh max-h-dvh w-full max-w-3xl overflow-hidden bg-transparent p-0 text-ink backdrop:bg-black/70 sm:h-fit sm:max-h-[90dvh] sm:w-[calc(100%-2rem)] sm:rounded-xl"
    >
      <div className="flex h-full max-h-dvh flex-col bg-tint sm:max-h-[90dvh] sm:border sm:border-hairline sm:rounded-xl">
        <div className="flex justify-end border-b border-hairline px-3 py-1.5">
          <button type="button" onClick={() => router.back()} className="rounded-full px-3 py-1 text-sm font-semibold text-ash hover:bg-veil hover:text-ink">
            Cerrar ✕
          </button>
        </div>
        <div data-scroll className="min-h-0 overflow-y-auto overscroll-contain p-3 sm:p-4">{children}</div>
      </div>
    </dialog>
  );
}

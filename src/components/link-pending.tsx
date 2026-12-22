"use client";

import { useLinkStatus } from "next/link";

/** Barra que avisa que la página del enlace está cargando. Va dentro de un <Link> con `relative`. */
export function LinkPending() {
  const { pending } = useLinkStatus();
  return <span aria-hidden className={`link-pending ${pending ? "is-pending" : ""}`} />;
}

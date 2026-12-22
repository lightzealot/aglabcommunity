"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(max-width: 639px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** Pantalla de celular, para textos que no caben (como los de ayuda dentro de un campo). */
export function useIsPhone() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}

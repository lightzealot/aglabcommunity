"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type MascotElement = HTMLElement & { config?: Record<string, string> };

/** Bienvenida con la mascota (Web Component de /public/mascota). Solo cliente, una instancia, sin servicios externos. */
type Props = { startUrl?: string; resourcesUrl?: string; chatUrl?: string; title?: string; message?: string; storageKey?: string };

export function CommunityMascot({
  startUrl,
  resourcesUrl,
  chatUrl,
  title = "¡Hola, soy Mobi! Bienvenido a la comunidad",
  message = "Te acompaño en tus primeros pasos. Aquí aprendemos a usar la IA y a convertir ideas en proyectos. ¿Por dónde quieres empezar?",
  storageKey = "aglab-community-welcome-v3",
}: Props) {
  // En el chat se oculta: en el celular taparía el botón de enviar.
  const hidden = usePathname().startsWith("/chat");
  useEffect(() => {
    if (hidden) return;
    let cancelled = false;
    let el: MascotElement | null = null;
    (async () => {
      try {
        const src = "/mascota/mascot-welcome.js?v=8"; // archivo estático de /public, no se empaqueta
        await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ src);
      } catch {
        return; // sin la mascota la página funciona igual
      }
      if (cancelled || document.querySelector("community-mascot")) return;
      el = document.createElement("community-mascot") as MascotElement;
      el.config = {
        assetBase: "/mascota/assets/",
        storageKey,
        title,
        message,
        ...(startUrl ? { startUrl } : {}),
        ...(resourcesUrl ? { resourcesUrl } : {}),
        ...(chatUrl ? { chatUrl } : {}),
      };
      el.setAttribute("unread", String((window as unknown as { __chatUnread?: number }).__chatUnread ?? 0));
      document.body.append(el);
    })();
    return () => {
      cancelled = true;
      el?.remove();
    };
  }, [hidden, startUrl, resourcesUrl, chatUrl, title, message, storageKey]);
  return null;
}

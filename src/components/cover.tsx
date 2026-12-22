import Image from "next/image";

/**
 * Portada de un recurso o curso. Las del sitio se entregan al tamaño en que se ven y solo al acercarse a la pantalla;
 * las subidas desde el panel o de otro dominio se muestran tal cual.
 */
export function Cover({
  src,
  alt = "",
  sizes,
  priority = false,
  className = "h-full w-full object-cover",
}: {
  src: string;
  alt?: string;
  sizes: string;
  /** Para la imagen principal de la página: se carga de inmediato. */
  priority?: boolean;
  className?: string;
}) {
  const load = priority ? ({ loading: "eager", fetchPriority: "high" } as const) : ({ loading: "lazy" } as const);
  if (!/^\/(recursos|cursos)\/covers\//.test(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={className} {...load} />;
  }
  // Medidas reales de los archivos: 3:2 en recursos y 16:9 en cursos.
  const size = src.startsWith("/recursos/") ? { width: 1440, height: 960 } : { width: 1280, height: 720 };
  return <Image src={src} alt={alt} {...size} sizes={sizes} className={className} {...load} />;
}

/** Tarjetas en 1, 2 o 3 columnas. */
export const COVER_GRID = "(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw";

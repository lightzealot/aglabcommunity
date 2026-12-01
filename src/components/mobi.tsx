/** Mobi, la mascota de la comunidad. Las imágenes viven en /public/mascota/assets. */
export type MobiPose =
  | "hola"
  | "bienvenido"
  | "escribiendo"
  | "respondiendo"
  | "pensando"
  | "mira"
  | "logro"
  | "gracias"
  | "leyendo"
  | "evento"
  | "envivo"
  | "invitacion";

/** Si cambias el arte de una pose, sube este número para que no se vea la versión guardada. */
const ART = 1;

export function Mobi({ pose, size = 140, className = "" }: { pose: MobiPose; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/mascota/assets/mobi-${pose}.webp?v=${ART}`}
      alt=""
      width={size}
      height={size}
      decoding="async"
      className={`mobi-float shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/** Mobi con un globo de texto: para recibir a las personas y acompañar cada momento. */
export function MobiNote({
  pose,
  title,
  children,
  size = 96,
  className = "",
}: {
  pose: MobiPose;
  title: string;
  children?: React.ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
      <Mobi pose={pose} size={size} />
      <div className="relative min-w-0 flex-1 rounded-2xl border border-hairline bg-accent-soft px-4 py-3">
        <span className="absolute top-1/2 -left-[7px] h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-hairline bg-accent-soft" aria-hidden />
        <p className="font-semibold break-words">{title}</p>
        {children && <div className="mt-0.5 text-sm text-ash">{children}</div>}
      </div>
    </div>
  );
}

/** Estado vacío: Mobi + mensaje. Con `bare` no dibuja su propia tarjeta (para usarlo dentro de otra). */
export function EmptyState({ pose, children, bare = false }: { pose: MobiPose; children: React.ReactNode; bare?: boolean }) {
  return (
    <div className={`${bare ? "" : "card "}flex flex-col items-center gap-2 p-6 text-center text-sm text-ash`}>
      <Mobi pose={pose} size={130} />
      <div>{children}</div>
    </div>
  );
}

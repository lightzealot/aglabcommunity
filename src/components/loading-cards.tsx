/** Silueta de tarjetas mientras llega el contenido. */
export function LoadingCards({ count = 3 }: { count?: number }) {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">Cargando…</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} aria-hidden className="card animate-pulse p-4 motion-reduce:animate-none">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-veil" />
            <div className="h-3 w-32 rounded bg-veil" />
          </div>
          <div className="mt-4 h-4 w-3/4 rounded bg-veil" />
          <div className="mt-2 h-3 w-full rounded bg-veil" />
          <div className="mt-2 h-3 w-2/3 rounded bg-veil" />
        </div>
      ))}
    </div>
  );
}

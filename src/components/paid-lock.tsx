import { LockIcon } from "@/components/icons";

/** Marca bien visible de curso de pago, en dorado. */
export function PaidTag({ children = "De pago", className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#f2b824] px-3.5 py-1.5 text-sm font-bold tracking-wide text-[#2b1d00] uppercase shadow-md ${className}`}>
      <LockIcon size={17} /> {children}
    </span>
  );
}

/** Candado grande sobre la portada. El contenedor debe ser `relative`. */
export function PaidOverlay() {
  return (
    <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/55">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f2b824] text-[#2b1d00] shadow-xl ring-4 ring-white/70">
        <LockIcon size={34} />
      </span>
      <span className="rounded-full bg-black/70 px-3.5 py-1 text-sm font-bold tracking-widest text-white uppercase">De pago</span>
    </span>
  );
}

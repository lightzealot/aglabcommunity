import Link from "next/link";
import { Mobi } from "@/components/mobi";

export const metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <Mobi pose="pensando" size={180} />
      <h1 className="display mt-4 text-5xl">
        No la encuentro<span className="text-accent">.</span>
      </h1>
      <p className="mt-3 max-w-sm text-ash">Busqué esta página y no está. Puede que el enlace haya cambiado.</p>
      <Link href="/" className="btn btn-primary mt-6">
        Volver al inicio
      </Link>
    </main>
  );
}

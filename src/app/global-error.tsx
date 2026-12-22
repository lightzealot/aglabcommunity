"use client";

import "./globals.css";
import { ErrorScreen } from "@/components/error-screen";

/** Último recurso: reemplaza todo el documento cuando falla el layout principal. */
export default function GlobalError({ error }: { error: unknown }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <title>Algo se enredó · AG Lab</title>
        <ErrorScreen error={error} />
      </body>
    </html>
  );
}

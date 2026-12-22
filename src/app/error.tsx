"use client";

import { ErrorScreen } from "@/components/error-screen";

export default function ErrorPage({ error }: { error: unknown }) {
  return <ErrorScreen error={error} />;
}

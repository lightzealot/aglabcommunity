import { Fragment } from "react";

// Sin "use client": lo usan tanto componentes de servidor como de cliente.
/** Convierte las direcciones web del texto en enlaces. */
export function linkify(text: string) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} rel="noopener nofollow ugc" className="break-all text-accent underline">
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

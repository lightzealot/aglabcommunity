import type { CommunityMsg, MsgReply } from "@/lib/chat-channels";

/** Resumen de un mensaje para la cita. */
export const quoteText = (m: { body: string; imageUrl: string | null; audioUrl: string | null }) =>
  m.body || (m.audioUrl ? "🎤 Mensaje de voz" : m.imageUrl ? "📷 Imagen" : "");

/** Clic derecho sobre un mensaje = responder (salvo en enlaces, imágenes o texto seleccionado). */
export function onReplyContext(e: React.MouseEvent, reply: () => void) {
  if ((e.target as HTMLElement).closest("a, img") || window.getSelection()?.toString()) return;
  e.preventDefault();
  reply();
}

/** Lleva hasta el mensaje citado y lo resalta un momento. */
export function jumpTo(domId: string) {
  const el = document.getElementById(domId);
  if (!el) return;
  el.scrollIntoView({ block: "center", behavior: "smooth" });
  el.animate([{ backgroundColor: "rgba(245, 184, 36, 0.45)" }, { backgroundColor: "transparent" }], { duration: 1800 });
}

/** La cita que va encima de una respuesta. */
export function Quote({ reply, meId, onClick, mine = false }: { reply: MsgReply; meId: string; onClick: () => void; mine?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Ver el mensaje original"
      className={`my-1 block w-full max-w-full rounded-md border-l-4 px-2.5 py-1 text-left text-xs ${
        mine ? "border-white/70 bg-white/20" : "border-accent bg-veil"
      }`}
    >
      <span className={`block font-semibold ${mine ? "text-white" : "text-accent"}`}>↩ {reply.authorId === meId ? "Tú" : reply.name}</span>
      <span className={`line-clamp-2 break-words ${mine ? "text-white/85" : "text-ash"}`}>{reply.text}</span>
    </button>
  );
}

/** Barra sobre el cuadro de texto: a quién se está respondiendo. */
export function ReplyBar({ to, meId, onCancel }: { to: CommunityMsg; meId: string; onCancel: () => void }) {
  return (
    <div className="mb-2 flex items-start gap-2 rounded-lg border-l-4 border-accent bg-accent-soft px-3 py-1.5 text-sm">
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-accent">Respondiendo a {to.authorId === meId ? "tu mensaje" : to.name}</p>
        <p className="truncate text-xs text-ash">{quoteText(to)}</p>
      </div>
      <button type="button" onClick={onCancel} aria-label="Cancelar respuesta" className="shrink-0 px-1 text-xl leading-none text-ash hover:text-ink">
        ×
      </button>
    </div>
  );
}

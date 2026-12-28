/** Canales del chat de la comunidad (definidos en código; seguros para el navegador). */
export type Channel = {
  id: string;
  group: string;
  name: string;
  description: string;
  icon: string;
  /** Solo el admin puede publicar. */
  locked?: boolean;
  /** Textos del cuadro de escritura y del canal vacío, para las salas en otro idioma. */
  placeholder?: string;
  empty?: string;
};

export const CHANNELS: Channel[] = [
  { id: "reglas", group: "Empieza aquí", name: "Reglas", description: "Cómo convivimos en la comunidad.", icon: "📖", locked: true },
  { id: "anuncios", group: "Anuncios", name: "Anuncios", description: "Novedades de AG Lab.", icon: "📣", locked: true },
  { id: "general", group: "Conversación", name: "General", description: "Charla abierta de toda la comunidad.", icon: "#" },
  { id: "dudas", group: "Conversación", name: "Dudas", description: "Pregunta lo que necesites sobre IA.", icon: "#" },
  { id: "logros", group: "Conversación", name: "Logros", description: "Comparte lo que creaste o conseguiste.", icon: "🏆" },
  // Salas por idioma. Sin emojis de bandera: Windows no los dibuja.
  { id: "english", group: "Idiomas", name: "English", description: "Chat in English. Everyone is welcome.", icon: "EN", placeholder: "Write in English…", empty: "No messages yet. Say hi 👋" },
  { id: "portugues", group: "Idiomas", name: "Português", description: "Converse em português. Todos são bem-vindos.", icon: "PT", placeholder: "Escreva em português…", empty: "Ainda não há mensagens. Diga oi 👋" },
];

export const DEFAULT_CHANNEL = "general";
export const channelOf = (v: unknown): Channel =>
  CHANNELS.find((c) => c.id === v) ?? CHANNELS.find((c) => c.id === DEFAULT_CHANNEL)!;

export type MsgReply = { id: string; authorId: string; name: string; text: string };

export type CommunityMsg = {
  id: string;
  authorId: string;
  name: string;
  image: string | null;
  admin: boolean;
  body: string;
  imageUrl: string | null;
  audioUrl: string | null;
  pinned: boolean;
  at: string;
  reply: MsgReply | null;
};

export type OnlinePerson = { id: string; name: string; image: string | null; admin: boolean };

export type RoomData = {
  messages: CommunityMsg[];
  hasMore: boolean;
  pinned: CommunityMsg | null;
  unread: Record<string, number>;
  online: OnlinePerson[];
};

/** Los emojis a un toque del chat grande y del flotante. */
export const EMOJIS = ["👍", "❤️", "😂", "🔥", "🎉", "👏", "🙌", "🤔", "😍", "😅", "🚀", "💡", "✅", "🙏", "👋", "🤖"];

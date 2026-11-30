/** Canales del chat de la comunidad (definidos en código; seguros para el navegador). */
export type Channel = {
  id: string;
  group: string;
  name: string;
  description: string;
  icon: string;
  /** Solo el admin puede publicar. */
  locked?: boolean;
};

export const CHANNELS: Channel[] = [
  { id: "reglas", group: "Empieza aquí", name: "Reglas", description: "Cómo convivimos en la comunidad.", icon: "📖", locked: true },
  { id: "anuncios", group: "Anuncios", name: "Anuncios", description: "Novedades de AG Lab.", icon: "📣", locked: true },
  { id: "general", group: "Conversación", name: "General", description: "Charla abierta de toda la comunidad.", icon: "#" },
  { id: "dudas", group: "Conversación", name: "Dudas", description: "Pregunta lo que necesites sobre IA.", icon: "#" },
  { id: "logros", group: "Conversación", name: "Logros", description: "Comparte lo que creaste o conseguiste.", icon: "🏆" },
];

export const DEFAULT_CHANNEL = "general";
export const channelOf = (v: unknown): Channel =>
  CHANNELS.find((c) => c.id === v) ?? CHANNELS.find((c) => c.id === DEFAULT_CHANNEL)!;

export type CommunityMsg = {
  id: string;
  authorId: string;
  name: string;
  image: string | null;
  admin: boolean;
  body: string;
  imageUrl: string | null;
  pinned: boolean;
  at: string;
};

export type OnlinePerson = { id: string; name: string; image: string | null; admin: boolean };

export type RoomData = {
  messages: CommunityMsg[];
  hasMore: boolean;
  pinned: CommunityMsg | null;
  unread: Record<string, number>;
  online: OnlinePerson[];
};

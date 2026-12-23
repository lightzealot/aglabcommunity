/** Cookie que recuerda (en este dispositivo) que la persona cerró la tarjeta "Cómo empezar". */
export const START_VIDEO_COOKIE = "aglab_como_empezar";

/** La tarjeta se muestra durante las primeras 2 semanas, igual que la etiqueta "Nuevo miembro". */
export function isNewMember(createdAt: Date | string) {
  return Date.now() - new Date(createdAt).getTime() < 14 * 86_400_000;
}

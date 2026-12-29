¿Publicas algo en Marketplace y solo te ofrecen una miseria? Con **13 skills gratis** Claude escribe el anuncio, revisa en cuánto se ha vendido, mejora tus fotos y **prepara la respuesta para cada comprador**. Tú apruebas antes de que salga nada.

> Fuente: README y archivos del repositorio marketplace-skill (licencia MIT), revisados el 29 de diciembre de 2026. Los planes y botones pueden cambiar. Los precios y chats del video son un ejemplo.

=> [Ver el repositorio](https://github.com/maverickmaltin/marketplace-skill/tree/353e5d8fdd5c59de553c0333f0cb1b3e7feefca3)

## Lo que necesitas

- **Plan de pago de Claude** (Pro o superior): la pestaña Code no está en el plan gratis.
- La **app de escritorio de Claude** y **Python 3**.
- **Google Chrome** con la extensión **Claude in Chrome**, solo si quieres que lea precios y mensajes.
- **Higgsfield es opcional:** las fotos de estudio gastan créditos de tu cuenta y la skill te pregunta antes.

## 1. Instálalas

Abre la app de Claude, entra a **Code**, deja **Local** elegido y selecciona una carpeta. Pega esto:

```
Instala las skills de esta versión exacta:
https://github.com/maverickmaltin/marketplace-skill/tree/353e5d8fdd5c59de553c0333f0cb1b3e7feefca3
1. Copia las 13 carpetas de skills/ a ~/.claude/skills/
2. No uses la rama main: quiero esta versión revisada.
3. Deja el autopilot apagado.
4. Muéstrame la lista de las 13 skills instaladas.
```

Luego abre un **chat nuevo** en Code. Si al escribir `/mp-` no sale nada, usa `/reload-skills`.

## 2. Crea tu anuncio

Arrastra las fotos y pega esto (cambia lo que está entre corchetes):

```
Vende esto. Estoy en [tu ciudad] y el precio va en [tu moneda].
Escribe título, categoría, estado y una descripción honesta.
Si algo no se ve en las fotos, pregúntame: no lo inventes.
```

## 3. Ponle precio

`/mp-price` busca ventas reales sobre todo en **eBay y Mercari**, pensados para Estados Unidos. En Colombia y otros países úsalo como referencia y compara con anuncios de tu ciudad:

```
/mp-price
Busca en cuánto se ha vendido este artículo y compáralo con anuncios parecidos en [tu ciudad].
Separa precios de venta reales de precios pedidos y dame tres: publicar, ideal y mínimo.
```

## 4. Mejora las fotos

`/mp-photos` usa **Higgsfield**. ¿No quieres gastar créditos? Sube tu foto a ChatGPT o Gemini con este prompt:

```
Convierte esta foto en una foto de producto: fondo gris claro liso y luz suave.
No cambies el artículo: conserva color, forma, marcas de uso, rayones y defectos.
```

No escondas daños: la foto debe mostrar lo que el comprador va a recibir.

## 5. Negocia sin regalarlo

**Léelo antes:** los [términos de Meta](https://www.facebook.com/terms/) prohíben acceder a datos o recogerlos con medios automáticos sin su permiso. Si dejas que Claude lea tu bandeja por Chrome, **tu cuenta corre un riesgo**, aunque apruebes cada respuesta.

**Ruta más segura:** copia los mensajes y pégalos tú.

```
/negotiator
No abras Facebook. Te pego los mensajes de los compradores.
Precio publicado: [valor]. Mínimo: [valor]. Entrega: [lugar público y horarios].
No reveles mi mínimo. Dame una respuesta lista para copiar por comprador.
Mensajes: [pégalos aquí]
```

**Ruta del video:** en Code abre **Plugins → Conectores → Claude in Chrome** (el nombre puede variar), entra tú mismo a Facebook y pega:

```
Revisa mis mensajes de Marketplace, negocia con cada comprador para sacar el precio más alto que puedas y agenda la entrega con el que ofrezca más.
Mi mínimo es [valor]. Muéstrame cada respuesta y espera mi sí antes de enviarla.
```

=> [Cómo funciona Claude in Chrome](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)

## Las 13 skills

| Skill | Para qué sirve |
|---|---|
| `/mp-list` | Escribe el anuncio |
| `/mp-price` | Revisa en cuánto se vende |
| `/mp-photos` | Mejora tus fotos |
| `/negotiator` | Negocia con los compradores |
| `/mp-available` | Responde «¿sigue disponible?» |
| `/mp-scan` | Encuentra qué puedes vender en casa |
| `/mp-pickup` | Agenda la entrega |
| `/mp-timing` | Sugiere cuándo publicar |
| `/mp-relist` | Renueva un anuncio viejo |
| `/mp-crosspost` | Adapta el anuncio a otras plataformas |
| `/mp-bundle` | Arma paquetes |
| `/mp-flip` | Busca artículos para revender |
| `/mp-sales` | Lleva tus ventas |

## Cuídate al vender

- Deja el **autopilot apagado**: así nada se envía sin tu sí.
- Nunca compartas contraseñas ni **códigos de verificación**, ni con un comprador ni en el chat.
- Entrega en un lugar público y confirma el pago en tu propia app del banco.
- Revisé los archivos de esta versión y no encontré robo de datos ni código oculto. Fue una revisión manual, no una garantía: por eso el enlace apunta a una versión fija.

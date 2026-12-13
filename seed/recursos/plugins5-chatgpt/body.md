Si tu día se te va en correos, notas y mensajes, estos **cinco plugins de ChatGPT** te devuelven horas: Gmail, Notion, Slack, Apify y Zernio. Aquí tienes cómo conectar cada uno y un prompt listo para copiar. Datos revisados el 13 de diciembre de 2026.

## Lo que necesitas

| Qué | Detalle |
|---|---|
| ChatGPT | Una cuenta. Slack y los conectores propios (Apify) piden un plan de pago de ChatGPT. |
| Cuentas | Las de cada servicio: Gmail, Notion, Slack, Apify y Zernio. |
| Dónde se conectan | En ChatGPT en español: **Complementos** (en inglés, *Settings > Plugins*). En versiones viejas del celular aparece como **Apps**. |
| Precio | Los plugins no cuestan aparte. Apify da 5 USD de uso gratis al mes y Zernio es gratis hasta 2 cuentas. |

## Cómo se conecta un plugin

1. Abre ChatGPT y entra a **Complementos** (en inglés, **Plugins**), o ve directo a `chatgpt.com/plugins`.
2. Busca el plugin y pulsa **Instalar complemento** si aparece.
3. Pulsa el botón para conectar e inicia sesión con la cuenta que tiene tu información.
4. En un chat nuevo, pídele la tarea en lenguaje normal. Antes de cualquier acción con efecto fuera de ChatGPT, te pide permiso.

=> [Ayuda oficial de OpenAI: plugins y apps conectadas](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt)

## 1. Gmail: tu bandeja limpia cada mañana

Conéctalo desde **Complementos > Gmail**. ChatGPT lee y busca en tu correo; tú decides qué se responde.

```
Revisa mis correos de las últimas 24 horas. Sepáralos en: urgente, responder hoy, puede esperar y publicidad. Para cada correo de "responder hoy", escríbeme un borrador de respuesta corto, cordial y en mi tono, listo para copiar.
```

## 2. Notion: de notas desordenadas a tareas

Conéctalo desde **Complementos > Notion**. Según tu cuenta y tus permisos, ChatGPT puede leer tus páginas y también crear o actualizar páginas (siempre te pide aprobación).

```
Lee mi página de Notion "Notas de la semana". Convierte todo lo que esté desordenado en una lista de tareas con: tarea, prioridad (alta, media, baja), fecha sugerida y siguiente paso concreto. Si puedes, créala como una página nueva llamada "Tareas de esta semana".
```

## 3. Slack: ponte al día en un minuto

Conéctalo desde **Complementos > Slack** (pide un plan de pago de ChatGPT). Busca en los canales, hilos y mensajes directos a los que ya tienes acceso.

```
Revisa el canal #general y mis mensajes directos de hoy. ¿Qué decidimos mientras no estaba? Dame: decisiones tomadas, tareas que me asignaron, preguntas que me hicieron y quién espera respuesta mía.
```

## 4. Apify: clientes de Google Maps y espía a tu competencia

Apify no está en la lista de plugins: se agrega como **conector propio** (servidor MCP). Necesitas el **modo desarrollador** de ChatGPT, que pide plan de pago.

1. En ChatGPT activa el **modo desarrollador** (Developer mode).
2. Ve a **Settings > Apps & Connectors > Create**. Si no ves **Create**, activa el modo desarrollador o recarga la página.
3. Llena los campos: nombre `apify-mcp`, una descripción y en **MCP Server URL** pega:

```
https://mcp.apify.com
```

4. En autenticación elige **OAuth**, pulsa **Create** y autoriza con tu cuenta de Apify.
5. En un chat nuevo, pulsa **+** junto a la caja de texto, entra a **More** y elige tu conector de Apify.

El plan **Free** de Apify trae **5 USD de uso que se renuevan cada mes**, sin tarjeta (apify.com/pricing, 13-12-2026).

```
Usa Apify para sacar de Google Maps los 30 primeros resultados de "dentistas en Medellín": nombre, teléfono, web, calificación y número de reseñas. Ordénalos en una tabla y marca los que no tienen web: esos son mis mejores prospectos.
```

=> [Guía oficial de Apify para ChatGPT](https://docs.apify.com/integrations/chatgpt)

## 5. Zernio: programa tus redes y mira qué funcionó

En ChatGPT abre **Complementos**, busca **Zernio**, pulsa **Instalar complemento** y autoriza tu cuenta. No hay que pegar ninguna clave. Zernio es **gratis hasta 2 cuentas** (zernio.com/pricing, 13-12-2026).

```
Muéstrame cómo les fue a mis publicaciones de Instagram en los últimos 30 días, en una tabla por semana. Dime cuál fue la mejor y por qué crees que funcionó. Luego escríbeme 3 publicaciones con ese mismo estilo y prográmalas para martes, jueves y sábado a las 7 p. m.; antes de programarlas, muéstrame el texto final.
```

=> [Zernio para ChatGPT](https://zernio.com/chatgpt)

## Límites que conviene saber

- **Gmail:** lo seguro es que lee y busca tu correo. Si tu conexión no ofrece guardar borradores, ChatGPT te deja el texto para copiar y pegar.
- **Notion:** crear o editar páginas depende de tu cuenta, tus permisos y la configuración del espacio de trabajo.
- **Slack:** pide plan de pago de ChatGPT y solo ve lo que tú ya puedes ver.
- **Apify:** los conectores propios exigen modo desarrollador. Las herramientas del conector no se cambian después de crearlo: si quieres otras, crea uno nuevo. Cada búsqueda gasta de tus 5 USD del mes.
- **Zernio:** el plugin de ChatGPT solo publica, programa y lee métricas. Los mensajes directos, los comentarios y los anuncios no están en el plugin.
- Los nombres de los menús cambian con las versiones de ChatGPT; si no ves uno, búscalo en **Configuración** o en **Complementos**.

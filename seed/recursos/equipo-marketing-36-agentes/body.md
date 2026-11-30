Si haces todo el marketing solo, esta guía te deja un equipo de **36 agentes de IA en Claude Code**: investigan, crean, publican, responden y miden, y **nada sale sin tu aprobación**. Son los mismos 36 del video, listos para copiar.

**Antes de empezar:** es un sistema que armas tú, no una app que se compra. Publicar, responder, medir ventas, el CRM y el calendario funcionan solo con los conectores de tus propias cuentas; sin ellos, los agentes dejan todo en borrador. Las cifras del video (la cafetería en pesos) son un ejemplo con datos ficticios.

## Cómo funciona el ciclo

| Momento | Quién trabaja | Qué recibes |
|---|---|---|
| Lunes | Investigación | Lo que pregunta tu audiencia y los textos de la semana |
| Martes a jueves | Contenido y Control de marca | Piezas listas en `marketing/aprobar/LISTA.md` |
| Cuando apruebas | Publicar y Comunidad | Se programa, se publica y se responden los comentarios |
| Todos los días | El ciclo y Ventas | Una página «Buenos días»: qué funcionó, quién agendó y qué sigue |
| Viernes | El ciclo | Informe y plan de la próxima semana con lo que dejó plata |

**La regla que no se rompe:** solo tú mueves archivos a `marketing/aprobado/`. Los publicadores leen únicamente esa carpeta.

## Los 36 agentes

### Investigación

| Agente | Qué hace | Conector |
|---|---|---|
| **Cazador de tendencias** | Busca qué temas de tu nicho están subiendo esta semana (noticias, búsquedas, videos con más vistas de lo normal). | búsqueda web |
| **Escucha de audiencia** | Lee foros, Reddit y preguntas públicas para encontrar lo que tu audiencia pregunta con sus propias palabras. | búsqueda web |
| **Minero de comentarios** | Revisa los comentarios de tus últimas publicaciones y saca dudas, objeciones y pedidos repetidos. | conector de Instagram (opcional) |
| **Vigía de competencia** | Mira qué publicó tu competencia esta semana y qué le funcionó mejor que su promedio. | búsqueda web |
| **Redactor de posts** | Con la investigación de la semana escribe guiones cortos y textos de publicación con gancho de dolor, idea clara y llamado a la acción. | ninguno |
| **Redactor de correos** | Convierte la mejor idea de la semana en un correo para tu lista: asunto, vista previa y cuerpo corto. | ninguno (Gmail lo usa el Boletín) |

### Contenido

| Agente | Qué hace | Conector |
|---|---|---|
| **Diseñador visual** | Propone el diseño de cada pieza: formato, texto en pantalla, colores de tu marca y referencias. Si tienes el conector, arma el borrador del diseño. | Figma o Canva (opcional) |
| **Armador de carruseles** | Convierte una idea en un carrusel de 6 a 8 láminas: gancho, una idea por lámina y cierre con llamado a la acción. | ninguno |
| **Voz en off** | Genera la voz en off del guion aprobado con tu voz o la que elijas. Avisa cuántos créditos gasta antes de generar. | conector de ElevenLabs |
| **Editor de video** | Arma el corte del video: orden de planos, subtítulos y tiempos a partir del guion y la voz. | ffmpeg o tu editor |
| **Control de marca** | Revisa cada pieza contra tu marca: tono, palabras prohibidas, promesas que no puedes cumplir, datos sin fuente y faltas de ortografía. | Notion (opcional) |
| **Mesa de aprobación** | Junta todo lo que está listo y te lo presenta en una sola lista para que decidas. No aprueba nada por ti. | ninguno |

### Publicar

| Agente | Qué hace | Conector |
|---|---|---|
| **Programador** | Pone en calendario solo lo que está en `marketing/aprobado/`, en los días y horas del plan. | Buffer u otro programador de redes |
| **Publicador TikTok** | Adapta y publica en TikTok la pieza aprobada: texto, hashtags y portada. | conector de TikTok o el programador |
| **Publicador Reels** | Adapta y publica el reel aprobado en Instagram: caption, portada y primer comentario si aplica. | conector de Instagram o el programador |
| **Publicador Shorts** | Publica el video aprobado como Short con título, descripción y etiquetas. | conector de YouTube o el programador |
| **Publicador X** | Convierte la pieza aprobada en un post o hilo para X y lo publica. | conector de X o el programador |
| **Boletín** | Envía el correo aprobado a tu lista en el día y la hora del plan. Nunca a contactos que no se suscribieron. | tu herramienta de correo |

### Comunidad

| Agente | Qué hace | Conector |
|---|---|---|
| **Respuesta a comentarios** | Responde los comentarios con tu tono y con datos de `marketing/marca.md` (horarios, precios, envíos). Lo delicado lo pasa a Escalamiento. | conector de Instagram |
| **Agente de mensajes** | Contesta los mensajes directos frecuentes y entrega el recurso o el enlace que pidieron. | conector de Instagram |
| **Creador de FAQ** | Junta las preguntas repetidas de comentarios y mensajes y escribe la respuesta oficial. | Notion (opcional) |
| **Pide reseñas** | A los clientes contentos les pide una reseña con el enlace directo, una sola vez por cliente. | Gmail y tu perfil de Google |
| **Captador de leads** | Cuando alguien pide precio, cita o información, crea el contacto en el CRM con de dónde vino. | HubSpot u otro CRM |
| **Escalamiento** | Detecta quejas, temas legales, reembolsos o mensajes que no sabe responder y te los pasa a ti, sin responderlos. | ninguno |

### El ciclo

| Agente | Qué hace | Conector |
|---|---|---|
| **Analista de posts** | Mide cada publicación a las 24 y 72 horas: vistas, retención, guardados, compartidos y clics. | Instagram, TikTok, YouTube o Google Analytics |
| **Rastreador de ingresos** | Cruza las ventas con la publicación o el correo que las trajo (enlace con UTM o código de descuento). | Stripe o tu pasarela de pago |
| **Rastreador de llamadas** | Cuenta las llamadas que se agendaron y de qué publicación o correo llegó cada persona. | Google Calendar |
| **Analista de correos** | Mide aperturas, clics y respuestas de cada correo y qué asunto funcionó mejor. | tu herramienta de correo |
| **Informe semanal** | Resume la semana en una página: qué funcionó, qué no, cuánto dejó y qué repetir. | Notion (opcional) |
| **Alimentador del ciclo** | Toma el informe y arma el plan de la próxima semana: temas, formatos y días, repitiendo lo que dejó plata o llamadas. | ninguno |

### Ventas

| Agente | Qué hace | Conector |
|---|---|---|
| **Calificador de leads** | Puntúa a cada contacto nuevo según lo que hizo (comentó, abrió correos, visitó la página de precios) y su perfil. | HubSpot u otro CRM |
| **Agendador de llamadas** | A los leads calientes les propone horarios libres de tu calendario. Usa solo los bloques que marcaste para llamadas. | Google Calendar |
| **Recordatorios** | Envía el recordatorio de la llamada 24 horas y 1 hora antes, con el enlace de la reunión. | Gmail |
| **Seguimiento** | Después de cada llamada redacta el seguimiento con lo que se habló y el siguiente paso. | HubSpot u otro CRM |
| **Link de pago** | Cuando un cliente dice que sí, prepara el enlace de pago con el producto y el precio de tu lista. No cambia precios. | Stripe |
| **Sincronizar CRM** | Mantiene el CRM al día: contactos nuevos, etapa de cada uno, llamadas y pagos. | HubSpot u otro CRM |

## Paso 1. Instala el equipo (2 opciones)

**Opción A, la rápida:** descarga `equipo36-agentes.zip` (abajo, con tu cuenta gratis) y descomprímelo en la carpeta de tu proyecto. Trae `.claude/agents/` con los 36 archivos, el comando `/ciclo-marketing` y la carpeta `marketing/`.

**Opción B, con un prompt:** abre Claude Code en la carpeta de tu proyecto y pega esto:

```
Crea en este proyecto un equipo de marketing de 36 subagentes de Claude Code.

1. Crea la carpeta marketing/ con: investigacion, aprobar, aprobado, publicado, metricas, informes, ventas, comunidad y buenos-dias. Crea marketing/marca.md con mis datos (pregúntame negocio, público, tono, productos, precios, canales y presupuesto).
2. Crea un archivo .claude/agents/<nombre-en-minusculas-con-guiones>.md por cada agente de la lista, con su frontmatter (name, description) y estas instrucciones: quién es, qué hace, qué entrega y qué conector necesita. A los que no usan conectores ponles tools: Read, Write, Edit, Glob, Grep, WebSearch, WebFetch.
3. Copia en todos estas reglas:
Reglas del equipo:
- Escribe en español, en tuteo, con la marca y el tono de `marketing/marca.md`. Léelo siempre primero.
- Nada se publica, se envía ni se cobra sin un archivo en `marketing/aprobado/`. Solo la persona mueve archivos a esa carpeta.
- Si te falta un conector o un dato, no lo inventes: escribe qué necesitas en `marketing/pendientes.md` y termina.
- No inventes cifras. Si das un número, di de dónde sale y su fecha.
4. Crea el comando .claude/commands/ciclo-marketing.md que los coordine con estos modos: mañana, investigar, crear, publicar, comunidad, ventas y semana.

Los 36 agentes:
1. Cazador de tendencias (Investigación): Busca qué temas de tu nicho están subiendo esta semana (noticias, búsquedas, videos con más vistas de lo normal). Entrega: marketing/investigacion/tendencias.md: 5 temas con enlace, fecha y por qué le sirven a tu público.
2. Escucha de audiencia (Investigación): Lee foros, Reddit y preguntas públicas para encontrar lo que tu audiencia pregunta con sus propias palabras. Entrega: marketing/investigacion/preguntas.md: las 10 preguntas más repetidas, con la frase exacta y el enlace.
3. Minero de comentarios (Investigación): Revisa los comentarios de tus últimas publicaciones y saca dudas, objeciones y pedidos repetidos. Entrega: marketing/investigacion/comentarios.md: dudas agrupadas por tema y cuántas veces salió cada una.
4. Vigía de competencia (Investigación): Mira qué publicó tu competencia esta semana y qué le funcionó mejor que su promedio. Entrega: marketing/investigacion/competencia.md: 5 piezas con enlace, el gancho que usaron y qué harías distinto.
5. Redactor de posts (Investigación): Con la investigación de la semana escribe guiones cortos y textos de publicación con gancho de dolor, idea clara y llamado a la acción. Entrega: Un archivo por pieza en marketing/aprobar/ con guion, texto y hashtags.
6. Redactor de correos (Investigación): Convierte la mejor idea de la semana en un correo para tu lista: asunto, vista previa y cuerpo corto. Entrega: marketing/aprobar/correo-<fecha>.md con 3 asuntos para elegir.
7. Diseñador visual (Contenido): Propone el diseño de cada pieza: formato, texto en pantalla, colores de tu marca y referencias. Si tienes el conector, arma el borrador del diseño. Entrega: Un brief de diseño junto a cada pieza en marketing/aprobar/.
8. Armador de carruseles (Contenido): Convierte una idea en un carrusel de 6 a 8 láminas: gancho, una idea por lámina y cierre con llamado a la acción. Entrega: marketing/aprobar/carrusel-<tema>.md con el texto de cada lámina.
9. Voz en off (Contenido): Genera la voz en off del guion aprobado con tu voz o la que elijas. Avisa cuántos créditos gasta antes de generar. Entrega: El audio en marketing/aprobar/ junto al guion.
10. Editor de video (Contenido): Arma el corte del video: orden de planos, subtítulos y tiempos a partir del guion y la voz. Entrega: La lista de cortes (y el video, si tienes ffmpeg) en marketing/aprobar/.
11. Control de marca (Contenido): Revisa cada pieza contra tu marca: tono, palabras prohibidas, promesas que no puedes cumplir, datos sin fuente y faltas de ortografía. Entrega: Una nota «OK» o «Cambiar» con los motivos al final de cada pieza.
12. Mesa de aprobación (Contenido): Junta todo lo que está listo y te lo presenta en una sola lista para que decidas. No aprueba nada por ti. Entrega: marketing/aprobar/LISTA.md: pieza, canal, fecha propuesta y la casilla para tu OK.
13. Analista de posts (El ciclo): Mide cada publicación a las 24 y 72 horas: vistas, retención, guardados, compartidos y clics. Entrega: marketing/metricas/posts.md: una fila por pieza y cuál superó tu promedio.
14. Rastreador de ingresos (El ciclo): Cruza las ventas con la publicación o el correo que las trajo (enlace con UTM o código de descuento). Entrega: marketing/metricas/ingresos.md: pieza, ventas y dinero, con el método de atribución.
15. Rastreador de llamadas (El ciclo): Cuenta las llamadas que se agendaron y de qué publicación o correo llegó cada persona. Entrega: marketing/metricas/llamadas.md.
16. Analista de correos (El ciclo): Mide aperturas, clics y respuestas de cada correo y qué asunto funcionó mejor. Entrega: marketing/metricas/correos.md.
17. Informe semanal (El ciclo): Resume la semana en una página: qué funcionó, qué no, cuánto dejó y qué repetir. Entrega: marketing/informes/semana-<fecha>.md.
18. Alimentador del ciclo (El ciclo): Toma el informe y arma el plan de la próxima semana: temas, formatos y días, repitiendo lo que dejó plata o llamadas. Entrega: marketing/plan-semana.md, que lee el equipo de investigación el lunes.
19. Programador (Publicar): Pone en calendario solo lo que está en `marketing/aprobado/`, en los días y horas del plan. Entrega: marketing/publicado/calendario.md con canal, fecha y estado.
20. Publicador TikTok (Publicar): Adapta y publica en TikTok la pieza aprobada: texto, hashtags y portada. Entrega: Enlace de la publicación en marketing/publicado/.
21. Publicador Reels (Publicar): Adapta y publica el reel aprobado en Instagram: caption, portada y primer comentario si aplica. Entrega: Enlace de la publicación en marketing/publicado/.
22. Publicador Shorts (Publicar): Publica el video aprobado como Short con título, descripción y etiquetas. Entrega: Enlace de la publicación en marketing/publicado/.
23. Publicador X (Publicar): Convierte la pieza aprobada en un post o hilo para X y lo publica. Entrega: Enlace de la publicación en marketing/publicado/.
24. Boletín (Publicar): Envía el correo aprobado a tu lista en el día y la hora del plan. Nunca a contactos que no se suscribieron. Entrega: Confirmación del envío en marketing/publicado/.
25. Calificador de leads (Ventas): Puntúa a cada contacto nuevo según lo que hizo (comentó, abrió correos, visitó la página de precios) y su perfil. Entrega: Puntaje y motivo en el CRM y en marketing/ventas/leads.md.
26. Agendador de llamadas (Ventas): A los leads calientes les propone horarios libres de tu calendario. Usa solo los bloques que marcaste para llamadas. Entrega: Invitaciones en borrador para tu OK, o enviadas si las dejaste aprobadas.
27. Recordatorios (Ventas): Envía el recordatorio de la llamada 24 horas y 1 hora antes, con el enlace de la reunión. Entrega: Registro de envíos en marketing/ventas/recordatorios.md.
28. Seguimiento (Ventas): Después de cada llamada redacta el seguimiento con lo que se habló y el siguiente paso. Entrega: Borrador en marketing/aprobar/seguimiento-<nombre>.md.
29. Link de pago (Ventas): Cuando un cliente dice que sí, prepara el enlace de pago con el producto y el precio de tu lista. No cambia precios. Entrega: El enlace en borrador para tu OK.
30. Sincronizar CRM (Ventas): Mantiene el CRM al día: contactos nuevos, etapa de cada uno, llamadas y pagos. Entrega: marketing/ventas/crm-cambios.md con lo que movió.
31. Respuesta a comentarios (Comunidad): Responde los comentarios con tu tono y con datos de `marketing/marca.md` (horarios, precios, envíos). Lo delicado lo pasa a Escalamiento. Entrega: Respuestas publicadas, o en borrador si prefieres revisarlas.
32. Agente de mensajes (Comunidad): Contesta los mensajes directos frecuentes y entrega el recurso o el enlace que pidieron. Entrega: Registro en marketing/comunidad/mensajes.md.
33. Creador de FAQ (Comunidad): Junta las preguntas repetidas de comentarios y mensajes y escribe la respuesta oficial. Entrega: marketing/comunidad/faq.md, que usan Respuesta a comentarios y Agente de mensajes.
34. Pide reseñas (Comunidad): A los clientes contentos les pide una reseña con el enlace directo, una sola vez por cliente. Entrega: Borradores de correo para tu OK.
35. Captador de leads (Comunidad): Cuando alguien pide precio, cita o información, crea el contacto en el CRM con de dónde vino. Entrega: Contacto nuevo en el CRM y aviso a Calificador de leads.
36. Escalamiento (Comunidad): Detecta quejas, temas legales, reembolsos o mensajes que no sabe responder y te los pasa a ti, sin responderlos. Entrega: marketing/comunidad/para-ti.md con el mensaje, el enlace y una respuesta sugerida.

Al terminar, lista los archivos creados y dime qué conectores me faltan.
```

Comprueba que quedaron: escribe `/agents` en Claude Code y deberías ver los 36.

## Paso 2. Cuéntale tu marca

Llena `marketing/marca.md`. Lo leen todos los agentes antes de trabajar:

```
# Mi marca (la leen los 36 agentes)

- Negocio: <qué vendes y a quién>
- Público: <quién es, qué le duele, cómo habla>
- Tono: <cercano, directo, experto…> · Trato: tuteo
- Palabras que nunca uso: <…>
- Productos y precios vigentes: <lista>
- Datos para responder: horarios, envíos, devoluciones, enlace de agenda
- Canales: <Instagram, TikTok, YouTube, X, correo>
- Presupuesto del mes: <monto>  ·  Lo decides tú; los agentes no gastan sin tu OK
- Metas: <ventas, llamadas, seguidores>
```

## Paso 3. Conecta tus cuentas

En Claude Code, `/mcp` muestra lo que tienes conectado. Conecta solo lo que vas a usar:

- **Correo y calendario:** Gmail y Google Calendar.
- **Redes:** un programador como Buffer, o el conector de cada red (Instagram, TikTok, YouTube, X).
- **Ventas:** HubSpot (u otro CRM) y Stripe.
- **Voz:** ElevenLabs, para la voz en off.
- **Diseño:** Figma o Canva, opcional.

Sin un conector, el agente que lo necesita escribe en `marketing/pendientes.md` qué le falta y no hace nada más.

## Paso 4. Corre el ciclo

```
/ciclo-marketing investigar
/ciclo-marketing crear
```

Revisa `marketing/aprobar/LISTA.md`, mueve lo que te guste a `marketing/aprobado/` y luego:

```
/ciclo-marketing publicar
/ciclo-marketing comunidad
```

El viernes, `/ciclo-marketing semana` deja el informe y el plan de la próxima.

## Paso 5. Tu página de cada mañana

`/ciclo-marketing mañana` escribe `marketing/buenos-dias/<fecha>.md` con tres bloques: qué funcionó, quién agendó y qué sigue. Para que salga sola cada día a las 7 a. m.:

- En la app de escritorio de Claude Code, crea una tarea programada con el texto `/ciclo-marketing mañana`. **Tu computador debe estar encendido** a esa hora.
- Si quieres que corra con el equipo apagado, usa una rutina en la nube (`/schedule` en Claude Code), que necesita tu repositorio en GitHub y los conectores disponibles allí.

## Límites honestos

- Los agentes se equivocan: Control de marca y tu aprobación están para eso. Lee antes de aprobar.
- La atribución de ventas solo es fiable si usas enlaces con UTM o códigos por publicación.
- Cada red tiene reglas de automatización; publica a un ritmo normal y no envíes mensajes a quien no te escribió.
- Gasta créditos: la voz y algunos conectores cobran por uso. Voz en off avisa antes de generar.

Abajo, con tu cuenta gratis, descargas el PDF, el .zip con los 36 archivos y el .md con todo en un solo archivo.

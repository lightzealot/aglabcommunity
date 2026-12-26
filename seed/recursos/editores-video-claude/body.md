Cambias un subtítulo y te toca esperar el video entero otra vez. Y mientras tanto, normalmente no ves ni un solo corte. La solución no es dejar Claude: es darle un **editor con línea de tiempo** donde tú ves lo que hace y corriges a mano.

> Fuente: README oficial de cada proyecto en GitHub, consultado el 25 de diciembre de 2026. Las estrellas, versiones y planes pueden cambiar.

## Cuál te conviene

| Editor | Úsalo para | Licencia | Estrellas |
|---|---|---|---|
| **OpenChatCut** | Videos hablados y entrevistas: pausas, repeticiones y subtítulos. | AGPL-3.0 | Más de 3.800 |
| **OpenFilm** | Videos hechos desde cero con Claude, viéndolos en vivo. | MIT | Más de 11.300 |
| **HyperFrames** | Motion graphics, títulos y gráficos animados. | Apache 2.0 | Más de 113.000 |

**¿No sabes cuál elegir?** Si te grabas hablando, empieza por OpenChatCut. Si no tienes grabación, por OpenFilm. Si quieres animaciones, por HyperFrames.

## Antes de empezar

- **Claude Code** instalado y con tu sesión abierta.
- **Node.js 24**: sirve para los tres. (OpenFilm pide 22.2 o superior e HyperFrames 22.19 o superior.)
- **FFmpeg**, que necesitan OpenFilm e HyperFrames cuando los usas desde Claude Code.

Si no sabes qué tienes instalado, pégale esto a Claude Code:

```
Revisa si tengo Node.js 24 y FFmpeg instalados en este computador.
Dime qué versión tengo de cada uno. Si falta algo, explícame cómo
instalarlo y pídeme permiso antes de hacerlo.
```

## 1. OpenChatCut: corta videos hablados

Es un editor de código abierto con pistas reales. Transcribe tu video, quita pausas y errores desde el texto y pone subtítulos que evitan tapar a la persona. Cada cambio se puede deshacer.

**Paso 1. Instálalo.** Descarga la app para Windows, Mac o Linux:

=> [Descargar OpenChatCut](https://github.com/0xsline/OpenChatCut/releases/latest)

Son versiones tempranas. La de Mac todavía no está firmada, así que el sistema puede pedirte que la autorices la primera vez.

**Paso 2. Enséñaselo a Claude.** En tu terminal:

```
npx skills add 0xsline/OpenChatCut
```

Luego abre OpenChatCut, entra a **Settings → MCP** y deja esa página a la vista: ahí están la dirección y el token de conexión. En Claude Code escribe `Set up OpenChatCut` y te guía. Si prefieres hacerlo a mano, corre este comando cambiando `<TOKEN>` por el tuyo:

```
claude mcp add --transport http -H "Authorization: Bearer <TOKEN>" openchatcut http://localhost:5199/api/external-mcp/mcp
```

**Paso 3. Edita.** Abre OpenChatCut, crea un proyecto, importa tu video y déjalo abierto. Después pégale esto a Claude Code:

```
Abre una sesión de edición en OpenChatCut con aprobación manual.
Lee el proyecto que tengo abierto y prepara un borrador:
1. Quita las pausas largas y las frases repetidas. Conserva la última toma.
2. Pon subtítulos cortos que no me tapen la cara.
3. No cambies nada más.
Envíame el borrador a revisión y espera a que yo lo apruebe en OpenChatCut
antes de decirme que está listo.
```

**Paso 4. Tú decides.** Revisa la propuesta dentro de OpenChatCut y aprueba o rechaza. Si un corte quedó mal, arrastra el clip. La exportación la haces tú desde el editor: Claude no puede exportar en estas sesiones.

La transcripción y las funciones de IA dentro del editor necesitan que configures su servicio. La línea de tiempo y la edición manual funcionan sin eso.

## 2. OpenFilm: mira el video mientras se arma

Tú y Claude trabajan sobre la misma película: ves cada cambio cuando ocurre, y lo que tú mueves a mano Claude también lo ve. Puedes señalar un clip, un momento o un subtítulo y pedir el cambio ahí.

**Opción fácil: la app.** Está para Mac y Windows, trae su propio agente y también funciona con Claude Code.

=> [Descargar OpenFilm](https://openfilm.dev)

**Opción Claude Code.** Agrega la skill desde tu terminal:

```
npx skills add openfilm/openfilm
```

O instálala como plugin, escribiendo esto dentro de Claude Code:

```
/plugin marketplace add openfilm/openfilm
/plugin install openfilm
```

Y pídele el video:

```
Usa OpenFilm para hacer un video vertical de 20 segundos sobre [TU TEMA].
Con música, textos grandes y un cierre que diga [TU LLAMADO A LA ACCIÓN].
Ábrelo en el editor para que yo lo vea mientras lo armas.
Avísame cuando esté la primera versión y no exportes hasta que yo te diga.
```

**Para corregir a mano:** abre el editor **Edit**, donde recortas, divides y mueves clips, o cambias textos, colores y tamaños. Tus cambios se guardan aparte del código, así que siguen ahí aunque Claude reescriba la escena. También puedes llevar la línea de tiempo a Premiere Pro, DaVinci Resolve o Final Cut Pro.

## 3. HyperFrames: motion graphics que puedes retocar

Es de HeyGen y convierte HTML en video. Como Claude ya sabe escribir HTML, se le da muy bien. Lo que recortas, divides o mueves queda en los mismos archivos con los que trabaja Claude.

**Paso 1. Dale las skills a Claude.** En tu terminal (en la lista, elige **Core Skills**):

```
npx skills add heygen-com/hyperframes
```

**Paso 2. Pide tu video:**

```
Usando /hyperframes, crea una animación vertical de 10 segundos para
presentar [TU PRODUCTO O TEMA], con un título que entra suave,
un dato destacado y música de fondo discreta.
Abre la vista previa y espera mi revisión antes de renderizar.
```

**Paso 3. Míralo y retócalo.** Desde la carpeta del proyecto:

```
npx hyperframes preview
npx hyperframes render
```

El primero abre la vista previa con línea de tiempo en tu navegador. El segundo crea el MP4: córrelo solo cuando ya te guste.

**¿No quieres usar la terminal?** HyperFrames Studio tiene plan gratis, en el navegador o como app para Mac, Windows y Linux, y la app acepta tu Claude Code.

=> [Ver HyperFrames en GitHub](https://github.com/heygen-com/hyperframes)

## Tu primer video, paso a paso

1. Elige **un solo editor** de la tabla. No instales los tres el mismo día.
2. Prueba con un video corto, de 30 a 60 segundos.
3. Pide **una cosa por vez**: primero cortes, luego subtítulos, al final música.
4. Mira la línea de tiempo después de cada cambio.
5. Arregla a mano lo pequeño: mover un clip es más rápido que explicarlo.
6. Exporta una sola vez, cuando todo esté aprobado.

## Si algo no te sale

- **Claude no encuentra OpenChatCut:** comprueba que la app esté abierta, con tu proyecto en pantalla. El token cambia cada vez que reinicias OpenChatCut: copia el nuevo en **Settings → MCP** y conecta otra vez. Revisa ahí también la dirección, porque el puerto puede cambiar.
- **No compartas ese token** ni lo muestres en pantalla si grabas.
- **Claude no usa la skill recién instalada:** cierra Claude Code y ábrelo otra vez.
- **Error de versión de Node:** corre `node -v`. Para OpenChatCut desde el código tiene que ser la 24.
- **No aparece FFmpeg:** instálalo y abre una terminal nueva.
- **Un cambio salió mal:** deshazlo en el editor antes de pedir otro.

## Qué es gratis y qué no

Los tres proyectos son de código abierto y puedes usarlos sin pagar. Lo que sí puede costar es la IA: Claude Code usa tu plan o tu clave de Anthropic, y la generación de imágenes, voces o videos depende del servicio que conectes. HyperFrames Studio, además, ofrece un plan Pro opcional.

**Empieza hoy con uno.** Cuando veas tu primer corte en la línea de tiempo antes de exportar, no vas a querer volver a editar a ciegas.

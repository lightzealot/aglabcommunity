Te grabas hablando, le pasas el video a Claude y sale una pieza con tu silueta en blanco y negro, fondos que cambian y cada palabra entrando justo cuando la dices. No abres ningún editor: Claude escribe el video como código y lo exporta a MP4.

> Receta probada en Windows 10 el 24 de diciembre de 2026 con un clip de 5 segundos: transcribir tardó 3 s, recortar a la persona 55 s (sin tarjeta gráfica) y exportar unos 20 s.

## Cómo funciona

| Paso | Qué pasa | Con qué |
|---|---|---|
| 1 | Saca cada palabra con su segundo exacto | faster-whisper |
| 2 | Te recorta del fondo | HyperFrames |
| 3 | Te pasa a blanco y negro sin perder la transparencia | FFmpeg |
| 4 | Decide una escena por idea y espera tu visto bueno | Claude |
| 5 | Anima cada palabra en su segundo y exporta | HyperFrames |

El video se procesa en tu PC; Claude trabaja desde la nube, así que necesitas internet. Lo único de pago es tu plan de Claude con acceso a Claude Code.

## Antes de grabar

- Una sola toma, buena luz y de 15 a 30 segundos.
- Ropa clara: la oscura desaparece en las escenas negras.
- Mejor de pie o en una silla sin cabecero: el recorte incluye la silla.
- Deja aire sobre tu cabeza; ahí va el texto.

## Paso 1. Prepara la carpeta

Instala la app de Claude, entra en la pestaña Code, elige trabajar en tu equipo y crea una carpeta con tu video dentro, llamado `crudo.mp4`. Pega esto:

```
Prepara esta carpeta para editar video hablado. Revisa si tengo Node.js 22 o superior, FFmpeg, Python y Google Chrome, y dime qué falta antes de instalarlo.
Crea un entorno de Python aquí mismo e instala faster-whisper junto con "av<19" (con av 19 falla la lectura del audio).
Crea un proyecto vertical de 1080x1920 a 30 fps con: npx hyperframes init pieza
Termina con una lista de lo que quedó funcionando. No edites nada todavía.
```

## Paso 2. Palabras y recorte

```
Trabaja con crudo.mp4:
1. Transcríbelo en español con faster-whisper y guarda palabras.json con cada palabra, su inicio y su fin. Muéstrame el texto para corregir nombres y marcas.
2. Recórtame del fondo: npx hyperframes remove-background crudo.mp4 -o recorte.webm
3. Con FFmpeg pasa el recorte a blanco y negro, sube un poco el contraste y conserva la transparencia (lee el archivo con libvpx-vp9).
4. Muéstrame un fotograma del recorte sobre rojo para revisar los bordes.
```

## Paso 3. El guion visual

Aquí está la diferencia entre un subtítulo y una edición: cada imagen sale de lo que dices.

```
Lee palabras.json y propón una escena por idea, en una tabla: segundo, frase, palabra fuerte, fondo e imagen.
Estilo: solo papel crema (#ECE8DD), negro y un rojo (#C4003A). Yo siempre en blanco y negro.
Alterna: papel con un círculo rojo detrás de mí, sala negra con la palabra gigante y borrosa detrás, rojo completo, y escenas sin mí con un solo objeto.
La imagen debe actuar la palabra: si digo «cortaron», parte el texto en dos; si digo «miles», llena la pantalla.
No cambies ni una palabra de lo que dije. No renderices hasta que apruebe la tabla.
```

¿Necesitas fotos para las escenas sin ti? Pídeselas a tu generador de imágenes con esta base:

```
Fotografía editorial en blanco y negro, negros profundos, grano fino, un único acento rojo carmesí, sin texto ni logos, vertical 9:16. Escena: [un casillero rojo entre casilleros blancos]
```

## Paso 4. Anima y exporta

```
Construye la pieza en HyperFrames con la tabla aprobada:
- Cada palabra entra en su segundo exacto de palabras.json: de borrosa a nítida en 0,2 s.
- Palabras de apoyo finas y pequeñas; la palabra fuerte, en negrita y al doble de tamaño.
- Cambio de escena: barrido lateral con desenfoque de 0,2 s, justo al empezar la frase.
- Baja mi silueta para que el texto nunca me tape la cara.
- Deja el texto fuera de los bordes que tapan Instagram y TikTok.
- Usa mi voz original completa.
Corre npx hyperframes check, enséñame una hoja con fotogramas y, cuando apruebe, exporta a MP4.
```

## Extra. El monitor con Claude trabajando

En el reel la pieza se ve dentro de un monitor, junto al chat, el video crudo y la línea de tiempo. Es un montaje: una segunda composición que recrea el proceso, no una grabación de pantalla.

```
Haz otra composición vertical: un monitor en un escritorio oscuro con resplandor rojo. Dentro, a la izquierda las miniaturas de las escenas; al centro un chat que explica cada decisión y debajo el video crudo; a la derecha la pieza terminada; abajo, la línea de tiempo con el cabezal. Todo sincronizado con la misma voz e inclinado en perspectiva, como la pantalla.
```

## Si algo falla

- **`metadata_errors` al transcribir:** instala la versión compatible con `pip install "av<19"`.
- **HyperFrames pide whisper-cpp o CMake:** no lo necesitas; ya transcribes con faster-whisper.
- **«GPU process isn't usable» al exportar:** haz que use tu Chrome. En PowerShell: `$env:HYPERFRAMES_BROWSER_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"` y exporta otra vez.
- **El texto te tapa la cara:** pide «baja mi silueta unos 500 píxeles».
- **Muchos cambios:** mándalos todos en un solo mensaje; gastas menos.

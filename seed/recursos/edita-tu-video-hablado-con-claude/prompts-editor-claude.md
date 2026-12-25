# Prompts para que Claude edite tu video hablado

Pégalos en orden en la pestaña Code de la app de Claude, dentro de la carpeta donde está `crudo.mp4`.

## 1. Preparar la carpeta

```
Prepara esta carpeta para editar video hablado. Revisa si tengo Node.js 22 o superior, FFmpeg, Python y Google Chrome, y dime qué falta antes de instalarlo.
Crea un entorno de Python aquí mismo e instala faster-whisper junto con "av<19" (con av 19 falla la lectura del audio).
Crea un proyecto vertical de 1080x1920 a 30 fps con: npx hyperframes init pieza
Termina con una lista de lo que quedó funcionando. No edites nada todavía.
```

## 2. Palabras y recorte

```
Trabaja con crudo.mp4:
1. Transcríbelo en español con faster-whisper y guarda palabras.json con cada palabra, su inicio y su fin. Muéstrame el texto para corregir nombres y marcas.
2. Recórtame del fondo: npx hyperframes remove-background crudo.mp4 -o recorte.webm
3. Con FFmpeg pasa el recorte a blanco y negro, sube un poco el contraste y conserva la transparencia (lee el archivo con libvpx-vp9).
4. Muéstrame un fotograma del recorte sobre rojo para revisar los bordes.
```

## 3. El guion visual

```
Lee palabras.json y propón una escena por idea, en una tabla: segundo, frase, palabra fuerte, fondo e imagen.
Estilo: solo papel crema (#ECE8DD), negro y un rojo (#C4003A). Yo siempre en blanco y negro.
Alterna: papel con un círculo rojo detrás de mí, sala negra con la palabra gigante y borrosa detrás, rojo completo, y escenas sin mí con un solo objeto.
La imagen debe actuar la palabra: si digo «cortaron», parte el texto en dos; si digo «miles», llena la pantalla.
No cambies ni una palabra de lo que dije. No renderices hasta que apruebe la tabla.
```

## Base para las fotos

```
Fotografía editorial en blanco y negro, negros profundos, grano fino, un único acento rojo carmesí, sin texto ni logos, vertical 9:16. Escena: [un casillero rojo entre casilleros blancos]
```

## 4. Animar y exportar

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

## Extra: el monitor

```
Haz otra composición vertical: un monitor en un escritorio oscuro con resplandor rojo. Dentro, a la izquierda las miniaturas de las escenas; al centro un chat que explica cada decisión y debajo el video crudo; a la derecha la pieza terminada; abajo, la línea de tiempo con el cabezal. Todo sincronizado con la misma voz e inclinado en perspectiva, como la pantalla.
```

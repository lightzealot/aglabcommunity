# Prompts para hacer reels con código

## 1. Monta tu estudio

```
Quiero montar un estudio de reels hechos con código en esta computadora.
1. Revisa si tengo raea, ffmpeg y Python. Lo que falte, dime qué es y de dónde sale, y pídeme permiso antes de instalarlo.
2. Crea esta estructura para cada reel: ref/ (referencia), audio/ (voz, efectos, música), film/ (la película en React), portada/ y guia/.
3. Crea un archivo REGLAS.md con mi marca: colores [tus colores], tipografía [tu fuente], cuenta [@tucuenta] y mis reglas fijas.
4. Cada vez que te corrija algo, anótalo en REGLAS.md para no repetir el error.
5. Al final, renderiza una prueba de 3 segundos y muéstrame un fotograma.
```

## 2. El guion

```
Escribe el guion de un reel vertical de 45 segundos sobre [tema] para [público].
- La primera frase nombra un dolor real, no un beneficio. Máximo 12 palabras.
- Es un diálogo entre dos personajes: [yo] y [mi asistente]. Frases cortas, como se habla.
- Cada cifra lleva su fuente. Si no la puedes comprobar, no la pongas.
- Cierra con una sola acción: «Comenta [PALABRA]».
Dame dos ganchos distintos para las dos versiones y, por cada línea, qué se ve en pantalla.
No produzcas nada hasta que yo apruebe.
```

## 3. La película en 3D

```
Haz la película en raea (React + TypeScript), 1080×1920 a 30 fps, con el guion aprobado y audio/vo.wav.
- Transcribe la voz con tiempos por palabra y corta las escenas en esos tiempos, no a ojo.
- Personajes en 3D con formas simples: cabeza, cuerpo y brazos aparte para animarlos. La boca se abre según el volumen de la voz.
- Un lugar con luz: oficina de noche, ventana con ciudad, una luz cálida y una fría, y profundidad de campo.
- Cambia de plano en cada línea: general, medio, primer plano y tres cuartos.
- Cada tarjeta explica lo que se está diciendo y se mueve con la voz.
Antes del video completo, renderiza 12 fotogramas en una sola hoja y muéstramelos.
```

## 4. Los subtítulos

```
Ponle subtítulos palabra por palabra a la película.
- Usa el texto del guion y solo los tiempos de la transcripción: así no hay errores de escritura.
- Máximo 22 caracteres por línea, letra gruesa de 70 px o más y la palabra clave en mi color.
- Que no tapen la cara, las tarjetas ni los botones de Instagram.
- Una etiqueta pequeña que diga quién habla.
```

## 5. La versión de prueba

```
Haz la versión B del mismo reel para publicarla como reel de prueba. Tiene que ser distinta de verdad:
1. Otro gancho hablado y otra portada.
2. Unos tramos a 1,1x y otros a 0,9x, sin cambiar el tono de la voz.
3. La escena en espejo, pero nunca los textos ni los logos.
4. Otra tipografía y otro color de texto.
5. Un acercamiento de 1,15x en algunos planos.
Genera las dos desde el mismo archivo con una variable, sin duplicar la película.
```

## 6. La revisión

```
Revisa el video terminado como si no lo hubieras hecho tú y dame una lista de fallas:
- Un fotograma por segundo: ¿hay texto cortado, tapado o de menos de 40 px?
- ¿La palabra del cierre se ve gigante y quieta al menos 1,5 segundos?
- ¿El personaje habla hasta el final o se queda quieto?
- Volumen en -14 LUFS y música al menos 15 dB por debajo de la voz.
- ¿Cada cifra que aparece tiene fuente?
Corrige lo que falle y dime también lo que no pudiste comprobar.
```

## 7. Conecta tu Instagram

Primero, en la terminal:

```
claude mcp add --transport http zernio https://mcp.zernio.com/v2/mcp
```

Luego, en Claude Code, escribe /mcp, elige zernio y aprueba. Después pega:

```
Usa el conector de Instagram que acabo de instalar. En esta primera sesión solo vas a leer: no publiques, no respondas y no borres nada.
1. Dime qué cuenta quedó conectada y confirma que es [@tucuenta].
2. Muéstrame mis últimos 5 reels con fecha, vistas, me gusta, comentarios, guardados y compartidos.
3. Haz una lista de lo que puedes hacer con este conector y de lo que no.
4. Escribe estas reglas en REGLAS.md:
   - Antes de publicar, programar o responder, muéstrame el video, el texto, la fecha y la hora, y espera mi sí.
   - Un sí vale para una sola publicación.
   - Nunca escribas mis claves en un archivo ni en el chat.
   - Si falta un dato, dilo. No lo inventes.
```

## 8. Analiza tus propios reels

```
Analiza mis últimos 15 reels de Instagram que tengan más de 24 horas publicados.
1. Haz una tabla con fecha, primera frase, duración, vistas, tiempo medio visto, guardados y compartidos. Marca cuáles son reels de prueba y compáralos aparte. Si falta un dato, escribe «sin dato».
2. Ordénalos por vistas y toma los 3 primeros.
3. Dime qué comparten esos 3 que no tengan los demás: cómo abren, de qué hablan, cuánto duran y qué se ve en el primer segundo.
4. Dime qué se repite en los 5 últimos.
5. Son 15 videos, no una prueba: escribe cada patrón como hipótesis y di qué dato la apoya.
6. Termina con tres listas cortas: qué repito, qué dejo de hacer y qué pruebo en el próximo reel.
Guarda todo en analisis.md con la fecha de hoy y léelo antes de escribir mi próximo guion.
```

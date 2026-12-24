¿Editar te está quitando todas las noches? En este reel no usé ningún generador de video: los personajes, la oficina y los textos son **código que escribió Claude Code** y que mi computadora convirtió en video con **raea**. Aquí tienes las herramientas y los prompts listos para copiar.

> Los 46 reels del video son los que registré en mi control de producción entre el 26 de noviembre y el 23 de diciembre de 2026. «Cero tokens de video» se refiere a **este** reel: Claude sí gasta tokens de texto para escribir el código, y la voz sale de ElevenLabs.

## Las herramientas

| Herramienta | Qué hace | Costo |
|---|---|---|
| **Claude Code** | Escribe el guion, el código de las escenas y revisa el resultado | Plan de pago de Claude |
| **raea** | Convierte ese código en video con tu tarjeta gráfica | Gratis |
| **ElevenLabs** | Pone las voces de los dos personajes | Según tu plan |
| **ffmpeg** | Une el audio y deja el archivo listo para Instagram | Gratis |
| **Transcriptor local (Whisper)** | Da el segundo exacto de cada palabra | Gratis |
| **Panel de publicación** | Programa el reel y contesta los comentarios | El mío es propio; usa la herramienta de automatización de Instagram que prefieras |

=> [Ver raea en GitHub](https://github.com/shinyobjectz/raea)

=> [Guía para instalar raea paso a paso](https://comunidad.andresgomez.store/recursos/raea-render-gpu)

## Cómo se conecta todo

1. **Guion:** Claude lo escribe y tú lo apruebas. Es el paso que más pesa.
2. **Voz:** se graba primero, porque todo lo demás se acomoda a ella.
3. **Película:** Claude escribe las escenas en React y raea las dibuja.
4. **Revisión:** una hoja con fotogramas antes de renderizar completo.
5. **Dos versiones:** una para tu perfil y otra como reel de prueba.
6. **Publicación:** la programas y dejas lista la respuesta a la palabra clave.

## Prompt 1. Monta tu estudio

```
Quiero montar un estudio de reels hechos con código en esta computadora.
1. Revisa si tengo raea, ffmpeg y Python. Lo que falte, dime qué es y de dónde sale, y pídeme permiso antes de instalarlo.
2. Crea esta estructura para cada reel: ref/ (referencia), audio/ (voz, efectos, música), film/ (la película en React), portada/ y guia/.
3. Crea un archivo REGLAS.md con mi marca: colores [tus colores], tipografía [tu fuente], cuenta [@tucuenta] y mis reglas fijas.
4. Cada vez que te corrija algo, anótalo en REGLAS.md para no repetir el error.
5. Al final, renderiza una prueba de 3 segundos y muéstrame un fotograma.
```

## Prompt 2. El guion

```
Escribe el guion de un reel vertical de 45 segundos sobre [tema] para [público].
- La primera frase nombra un dolor real, no un beneficio. Máximo 12 palabras.
- Es un diálogo entre dos personajes: [yo] y [mi asistente]. Frases cortas, como se habla.
- Cada cifra lleva su fuente. Si no la puedes comprobar, no la pongas.
- Cierra con una sola acción: «Comenta [PALABRA]».
Dame dos ganchos distintos para las dos versiones y, por cada línea, qué se ve en pantalla.
No produzcas nada hasta que yo apruebe.
```

## Prompt 3. La película en 3D

```
Haz la película en raea (React + TypeScript), 1080×1920 a 30 fps, con el guion aprobado y audio/vo.wav.
- Transcribe la voz con tiempos por palabra y corta las escenas en esos tiempos, no a ojo.
- Personajes en 3D con formas simples: cabeza, cuerpo y brazos aparte para animarlos. La boca se abre según el volumen de la voz.
- Un lugar con luz: oficina de noche, ventana con ciudad, una luz cálida y una fría, y profundidad de campo.
- Cambia de plano en cada línea: general, medio, primer plano y tres cuartos.
- Cada tarjeta explica lo que se está diciendo y se mueve con la voz.
Antes del video completo, renderiza 12 fotogramas en una sola hoja y muéstramelos.
```

## Prompt 4. Los subtítulos

```
Ponle subtítulos palabra por palabra a la película.
- Usa el texto del guion y solo los tiempos de la transcripción: así no hay errores de escritura.
- Máximo 22 caracteres por línea, letra gruesa de 70 px o más y la palabra clave en mi color.
- Que no tapen la cara, las tarjetas ni los botones de Instagram.
- Una etiqueta pequeña que diga quién habla.
```

## Prompt 5. La versión de prueba

```
Haz la versión B del mismo reel para publicarla como reel de prueba. Tiene que ser distinta de verdad:
1. Otro gancho hablado y otra portada.
2. Unos tramos a 1,1x y otros a 0,9x, sin cambiar el tono de la voz.
3. La escena en espejo, pero nunca los textos ni los logos.
4. Otra tipografía y otro color de texto.
5. Un acercamiento de 1,15x en algunos planos.
Genera las dos desde el mismo archivo con una variable, sin duplicar la película.
```

## Prompt 6. La revisión

```
Revisa el video terminado como si no lo hubieras hecho tú y dame una lista de fallas:
- Un fotograma por segundo: ¿hay texto cortado, tapado o de menos de 40 px?
- ¿La palabra del cierre se ve gigante y quieta al menos 1,5 segundos?
- ¿El personaje habla hasta el final o se queda quieto?
- Volumen en -14 LUFS y música al menos 15 dB por debajo de la voz.
- ¿Cada cifra que aparece tiene fuente?
Corrige lo que falle y dime también lo que no pudiste comprobar.
```

## Lo que debes saber

- **La primera vez es lenta.** Crear los personajes y la oficina es lo que más tarda; después se reutilizan.
- **Necesitas una tarjeta gráfica** con DirectX 12 o Vulkan, o un Mac con Apple Silicon.
- **No publiques sin mirar.** Yo apruebo el guion y veo cada video antes de que salga.
- **Los reels de prueba** se muestran primero a personas que no te siguen. Si tu cuenta no tiene la opción, publica solo la versión A.
- **raea cambia rápido:** la versión 0.2.0 salió el 13 de diciembre de 2026. Si algo no coincide, pídele a Claude que lea la documentación instalada.

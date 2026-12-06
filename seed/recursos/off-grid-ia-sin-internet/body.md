**Off Grid** es una app de código abierto (licencia MIT, 3.785 estrellas en GitHub al 6 de diciembre de 2026) que corre modelos de IA **dentro de tu móvil**: chatea, genera imágenes, lee PDF y ve por la cámara **sin internet**, sin cuenta y sin API key. Esta guía te lleva de cero a tu primera respuesta en modo avión.

=> [Repo oficial en GitHub](https://github.com/off-grid-ai/OGAM)

## Lo que necesitas

| Qué | Detalle |
|---|---|
| Móvil | iPhone (App Store) o Android (APK oficial). También corre en Mac con Apple Silicon. |
| Memoria | Cuanta más RAM, más grande el modelo. Un modelo de 4 GB ocupa unos 4 GB de RAM. |
| Espacio | Entre 1 y 5 GB por modelo. |
| Internet | Solo para instalar la app y bajar los modelos. Después, nada. |

## Paso 1. Instala la app

- **iPhone:** busca «Off Grid» en la App Store o entra al enlace oficial.
- **Android:** baja el APK de la última versión en GitHub (Releases) e instálalo. Si tu móvil lo pide, permite instalar apps de esa fuente solo para este archivo.

=> [App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)
=> [APK para Android (última versión)](https://github.com/off-grid-ai/OGAM/releases/latest)

## Paso 2. Deja que revise tu móvil

Al abrirla, la app detecta tu hardware (CPU, GPU o NPU) y usa el motor más rápido que funcione. En el gestor de modelos ves cuánta RAM ocupa cada uno y puedes expulsarlo con un toque.

**Consejo:** empieza con un modelo pequeño (de 1 a 3 GB). Si va fluido, sube de tamaño.

## Paso 3. Descarga un modelo abierto

Desde la app puedes bajar modelos como **Qwen 3, Llama 3.2, Gemma 3 o Phi-4**. También acepta **cualquier archivo `.gguf`** que traigas tú.

| Si tu móvil es… | Prueba primero |
|---|---|
| Gama media (6-8 GB de RAM) | Un modelo de 1-3B parámetros, cuantizado Q4 |
| Gama alta (12 GB o más) | Un modelo de 4-8B parámetros, cuantizado Q4 |

## Paso 4. Modelos sin censura (con cabeza)

Los modelos «sin censura» son versiones abiertas a las que la comunidad les quitó las negativas automáticas. Se publican en **Hugging Face** en formato GGUF.

1. Entra a Hugging Face desde el navegador del móvil.
2. Busca el nombre del modelo base seguido de `abliterated GGUF` o `uncensored GGUF`.
3. Baja una versión **Q4** del tamaño que aguanta tu móvil.
4. En Off Grid, importa el archivo `.gguf` desde tus descargas.

**Importante:** sin filtros no significa sin consecuencias. Úsalo solo con fines educativos y legales; lo que hagas con las respuestas es tu responsabilidad. Revisa la licencia de cada modelo antes de usarlo.

## Paso 5. Pon el modo avión y pruébalo

Con el modelo cargado, activa el **modo avión** y escribe tu primera pregunta. Si responde, ya tienes tu IA privada: funciona en un vuelo, en el metro o en mitad del monte.

Prompt de prueba:

```
Eres mi asistente sin conexión. Explícame en 5 pasos cómo organizar mi semana y termina con una lista de tareas para hoy.
```

## Paso 6. Imágenes, PDF y cámara

- **Imágenes:** genera imágenes con Stable Diffusion en el propio móvil (en Android con NPU Snapdragon tarda entre 5 y 10 s por imagen).
- **PDF:** adjunta un PDF al chat y pídele un resumen. El texto se extrae en el móvil.
- **Cámara:** con un modelo de visión (por ejemplo, Qwen3-VL o Gemma 3n) apunta a un documento, un recibo o una escena y pregúntale.

Prompt para PDF:

```
Resume este documento en 5 puntos, dime las 3 fechas o cifras más importantes y qué debería hacer yo después de leerlo.
```

## Privacidad: qué sale de tu móvil

Según el repo oficial, después de bajar el modelo **ningún dato sale de tu dispositivo**: ni a OpenAI, ni a Google, ni a nadie. Ojo con dos funciones que sí usan red si las activas: la **búsqueda web** de las herramientas y la conexión a **servidores remotos** (Ollama o LM Studio en tu red).

## Límites que conviene saber

- Los modelos del móvil son más pequeños que ChatGPT o Claude: van bien para resumir, redactar y preguntar, pero razonan menos.
- Calientan el móvil y gastan batería en sesiones largas.
- La app es gratis; hay un plan **Pro** opcional (voz que responde, personas y acciones) que no necesitas para nada de esta guía.
- Rendimiento de referencia del repo: 15-30 tokens por segundo en móviles de gama alta y 5-15 en gama media.

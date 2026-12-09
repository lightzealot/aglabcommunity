**Locally Uncensored** es un estudio de IA completo para tu ordenador: chat, imágenes, video y un agente que programa, todo en una sola app. Es de código abierto (licencia AGPL-3.0, 5.852 estrellas en GitHub al 9 de diciembre de 2026, versión 3.1.6) y en modo local es **gratis, sin cuenta y sin límites de uso**. Esta guía te lleva de cero a tu primer chat sin internet.

=> [Repo oficial en GitHub](https://github.com/PurpleDoubleD/locally-uncensored)

## Lo que necesitas

| Qué | Detalle |
|---|---|
| Sistema | Windows 10 u 11, Linux (AppImage, .deb o .rpm) o macOS 14+ con Apple Silicon (en beta). |
| Solo chat | Un modelo pequeño (3B) corre con 8 GB de RAM y sin tarjeta gráfica. Un 8B va cómodo con una gráfica de 6 GB. |
| Imágenes | Gráfica con 6 a 8 GB de VRAM. |
| Video | Los modelos grandes (Wan, Hunyuan) piden 12 GB de VRAM o más. |
| Internet | Solo para instalar la app y bajar los modelos. Después, no hace falta. |

**Consejo:** no te asustes con la tabla. La propia app te marca qué modelos caben en tu equipo antes de descargarlos.

## Paso 1. Descarga el instalador

Entra a la página de **Releases** del repo y baja el archivo de tu sistema:

| Sistema | Archivo |
|---|---|
| Windows | `Locally.Uncensored_3.1.6_x64-setup.exe` (recomendado) |
| Linux | `.AppImage`, `.deb` o `.rpm` |
| Mac (Apple Silicon, beta) | `LU_3.1.6_aarch64.dmg` |

=> [Descargar la última versión](https://github.com/PurpleDoubleD/locally-uncensored/releases/latest)

**Si Windows muestra «Windows protegió tu PC»:** es SmartScreen. Sale porque el instalador todavía no lleva certificado de firma. Pulsa **Más información** y luego **Ejecutar de todas formas**. El instalador se compila con GitHub Actions desde el código público; si quieres comprobarlo antes, el repo explica cómo en `SECURITY.md`.

## Paso 2. Instala y deja que prepare el motor

Ejecuta el instalador como cualquier programa. Al abrirla por primera vez, un asistente:

1. Busca si ya tienes un motor de IA funcionando en tu equipo.
2. Si no hay ninguno, instala uno con un clic (su propio **LU Engine**).
3. Hace lo mismo con **ComfyUI**, que es lo que dibuja las imágenes y el video.

Sin Docker, sin terminal y sin archivos de configuración.

## Paso 3. ¿Ya usas Ollama o LM Studio?

No instales nada dos veces. La app detecta **12 motores** que ya tengas: Ollama, LM Studio, Jan, GPT4All, KoboldCpp, llama.cpp, vLLM, LocalAI, text-generation-webui, TabbyAPI, Aphrodite y SGLang. Puede **enlazar los modelos que ya descargaste** con esas herramientas, sin copiarlos.

## Paso 4. Elige un modelo

Abre el gestor de modelos: marca cuáles caben en tu equipo y los baja con un clic. Estos son algunos de los que recomienda el propio repo:

| Modelo | Descarga | Para qué |
|---|---|---|
| Llama 3.1 8B Abliterated | 5 GB | Rápido y fiable, la primera descarga habitual. |
| Qwen3-VL 8B Abliterated | 5 GB | Entiende imágenes con una gráfica de 8 GB. |
| Gemma 4 12B Heretic | 7,4 GB | Con visión y otra «voz» distinta a Qwen. |
| Hermes 3 Llama 3.1 8B | 5 GB | Bueno para darle herramientas al agente. |

**¿Qué significa «sin censura»?** Los modelos *abliterated* tienen eliminada de los pesos la conducta de negarse que traían de fábrica. No es un truco que se pueda parchear: responden directo, sin «lo siento, no puedo ayudarte con eso».

**Importante:** sin filtros no significa sin consecuencias. Úsalo solo con fines educativos y legales. Lo que hagas con el modelo es tu responsabilidad.

## Paso 5. Chatea, crea y programa

Todo está en pestañas de la misma ventana, con los mismos modelos:

- **Chat:** pregunta, sube una imagen y pregúntale por ella, chatea con tus documentos, habla en vez de escribir e importa tus chats de ChatGPT, Claude o Gemini.
- **Create:** texto a imagen, editar fotos con máscara, quitar fondo, video, animar una imagen y música.
- **Code:** un agente que lee tu proyecto, te enseña los cambios antes de aplicarlos y corre tus tests.
- **Agent:** busca en la web, lee y escribe archivos y trabaja en segundo plano, siempre pidiendo tu permiso.

## Paso 6. Desconéctate y comprueba

Con el modelo ya descargado, apaga el wifi y haz una pregunta. En modo local el chat, el agente y la generación de imágenes y video corren en tu máquina y **funcionan sin conexión**.

Para que lo sepas: la app no lleva analítica ni manda informes de errores, pero cuando hay internet **consulta GitHub para buscar actualizaciones** (al arrancar y como mucho cada 6 horas). En Ajustes → General → Privacidad tienes la lista completa.

## Lo que conviene saber

- **El modo local es gratis.** Existe una nube opcional (LU Cloud) para modelos que no caben en tu gráfica, y esa sí es de pago. No la necesitas.
- **Mac está en beta:** de momento solo se ha probado en un Mac.
- **Android:** hay una app para el móvil (APK), pero esta guía es para el ordenador.
- **Antivirus:** algunos marcan el instalador por error (falso positivo). El repo explica cómo verificar el archivo.

=> [Guía oficial con capturas (en inglés)](https://locallyuncensored.com/guide/)

¿Sigues pagando una suscripción para hablarle a tu computador? **OpenUltron** es un asistente de voz **gratis y de código abierto** para **Windows 10/11**: dices «Ultron», te **contesta en voz alta** y hace cosas en tu PC. Está hecho sobre **OpenJarvis**, el proyecto de Stanford, y **solo te hace caso a ti**: aprende tu voz y a la tele ni la escucha.

> Fuente: README de codeWithNitish01/OpenUltron (licencia Apache 2.0), consultado el 17 de diciembre de 2026. Los planes gratis de los modelos pueden cambiar.

=> [Ver OpenUltron en GitHub](https://github.com/codeWithNitish01/OpenUltron)

## Lo que puedes decirle

| Dices | Qué pasa |
|---|---|
| «Ultron, what's the weather, and when's my first meeting?» | Te responde en voz alta con el clima y tu Google Calendar. |
| «Ultron, any new mail from my boss?» | Lee tu Gmail y te deja un borrador. Nunca envía correos solo. |
| «Ultron, what's on my screen?» | Un modelo de visión **local** mira tu pantalla y te explica. La captura no sale de tu PC. |
| «Ultron, pilot mode» | Toma el mouse y maneja apps y webs por ti. |

Las órdenes van en inglés: el proyecto está pensado en ese idioma. También abre aplicaciones, pone recordatorios, cambia el volumen y te responde por Telegram.

## Lo que necesitas

- **Windows 10 u 11** y un micrófono.
- **uv** (gestor de Python) y **Node.js 22+**.
- **Ollama** (opcional, recomendado) para usarlo sin internet.
- Una **clave gratis de NVIDIA** para el cerebro en la nube.
- **GPU no es obligatoria:** la voz se transcribe en el procesador. Una GPU de 4 GB solo hace más rápido el modelo local.

## Que lo instale tu agente (sin programar)

Abre **Claude Code, Codex** o el agente de programación que uses y pégale esto:

```
Instala OpenUltron en mi PC con Windows:
https://github.com/codeWithNitish01/OpenUltron
Sigue el README y docs/getting-started/voice-assistant.md.
1. Revisa que tenga uv, Node.js 22+ y Ollama; si falta algo, instálalo.
2. Clona el repo, corre uv sync con los extras del README y npm install en frontend.
3. Baja el modelo local: ollama pull qwen3.5:2b
4. Guíame para sacar mi clave gratis de NVIDIA y configurar OmniRoute con el combo ultron-free.
5. Crea ~/.openjarvis/cloud-keys.env, pero NO me pidas las claves en el chat: dime dónde pegarlas yo.
6. Al final, abre Start Ultron.cmd y dime qué decirle para probar.
```

## Un cerebro gratis con NVIDIA

| Paso | Qué haces |
|---|---|
| 1 | Entra a **build.nvidia.com** con una cuenta gratis de NVIDIA Developer. |
| 2 | Busca **Nemotron**, abre un modelo y pulsa **Get API Key**. La clave empieza por `nvapi-`. |
| 3 | Abre **OmniRoute** en `http://127.0.0.1:20128`, añade NVIDIA con tu clave y crea un combo llamado exactamente `ultron-free`. |
| 4 | Pega la clave en `C:\Users\<tú>\.openjarvis\cloud-keys.env` como `NVIDIA_API_KEY=nvapi-…`. |

=> [Sacar la clave gratis de NVIDIA](https://build.nvidia.com)

**¿Prefieres otra IA?** También acepta tu clave de Gemini, OpenAI, Claude, GLM o DeepSeek con dos líneas en el archivo de claves (`ULTRON_PROVIDER=gemini` y `GEMINI_API_KEY=…`).

## Hasta sin internet

Si no hay conexión, Ultron responde con un **modelo local de Ollama** (unos 2 GB):

```
ollama pull qwen3.5:2b
```

Pruébalo: desconecta el cable, dibuja algo y di «Ultron, what's on my screen?». Sin internet tarda un poco más (2 o 3 segundos hasta la primera palabra).

## Seguro, y qué hacer si no te sale

- **Pulsa Esc dos veces** o mueve el mouse y el modo piloto se detiene.
- Pide tu «sí» antes de **comprar, enviar, borrar o instalar**, y no escribe contraseñas ni números de tarjeta.
- **No reacciona a «Ultron»:** cierra la pestaña del HUD que tenga el micrófono encendido o revisa qué micrófono está elegido.
- **Respuestas vacías:** deja sin definir `OMNIROUTE_REASONING`.
- **Claves «vencidas» al reiniciar:** fija `STORAGE_ENCRYPTION_KEY` en `~/.omniroute/.env` y vuelve a poner las claves una vez.
- El modo piloto solo funciona en Windows; en macOS o Linux corre el servidor y el HUD en el navegador.

# Prompt para que tu agente instale OpenUltron

Pégalo en Claude Code, Codex o el agente de programación que uses, en tu PC con Windows.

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

# Prompts para conectar Google Colab a Claude Code

## 1. Conectar
```
Conecta Google Colab a Claude Code con Colab MCP (https://github.com/googlecolab/colab-mcp).
1. Revisa que tenga git y uv. Si falta uv, instálalo con: pip install uv
2. Agrega el servidor: claude mcp add --transport stdio colab-mcp -- uvx git+https://github.com/googlecolab/colab-mcp
3. Lee el README del repo, comprueba que no falte nada y dime cuándo reiniciar Claude Code.
4. No me pidas contraseñas: si se abre una pestaña de Colab, yo inicio sesión.
```

## 2. Usar (después de reiniciar)
```
Abre la conexión con Colab (herramienta open_colab_browser_connection).
En la pestaña que se abra yo elegiré la GPU. Cuando te avise, ejecuta nvidia-smi y dime qué GPU quedó.
Si no es la que elegí, para y dímelo antes de gastar más unidades.
```

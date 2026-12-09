## Qué es

**VisionClaude** es un proyecto de código abierto (licencia MIT) que conecta la cámara y la voz de tu iPhone, o de unas gafas **Ray-Ban Meta**, con tu sesión de **Claude Code**. Claude ve lo que tú ves, te responde con voz y puede usar las herramientas MCP y las skills que ya tengas conectadas.

Repo: [github.com/mrdulasolutions/visionclaude](https://github.com/mrdulasolutions/visionclaude) (259 estrellas el 09-12-2026, último cambio el 25-05-2026). Es un proyecto pequeño y no es oficial de Anthropic ni de Meta.

## Lo que necesitas

| Requisito | Cómo se consigue |
|---|---|
| Mac con macOS 13 o superior | Es obligatorio: la app se compila con Xcode |
| Xcode 15 o superior | Mac App Store |
| iPhone con iOS 17 o superior y cable USB | Tiene que ser un teléfono físico |
| Node.js 18+ | `brew install node` |
| Bun | `curl -fsSL https://bun.sh/install \| bash` |
| Claude Code | `npm install -g @anthropic-ai/claude-code` |
| Gafas Ray-Ban Meta | Opcionales: puedes probar solo con la cámara del iPhone |

## Paso 1. Clona e instala

```bash
git clone https://github.com/mrdulasolutions/visionclaude.git
cd visionclaude/ClaudeVision
./setup.sh
```

El instalador revisa dependencias, pide las claves y genera el proyecto de Xcode.

## Paso 2. Conecta el canal a Claude Code

En el archivo `.mcp.json` de tu proyecto agrega (cambia la ruta por la tuya):

```json
{
  "mcpServers": {
    "visionclaude": {
      "command": "bun",
      "args": ["run", "/ruta/a/visionclaude/ClaudeVision/channel/server.ts"]
    }
  }
}
```

Y abre Claude Code con el canal activado:

```bash
claude --dangerously-load-development-channels "server:visionclaude"
```

La palabra `dangerously` no es decorativa: estás cargando un canal en desarrollo. Lee el código antes y úsalo en un proyecto de prueba.

## Paso 3. Saca tu token

Abre `http://localhost:18790` en tu Mac. Ahí ves el **Channel Token** y la **IP de tu Mac**. No compartas el token ni lo muestres en pantalla.

## Paso 4. Conecta el iPhone

En la app VisionClaude, entra a **Settings** y llena **Host** (la IP de tu Mac), **Port** `18790` y **Channel Token**. Toca **Connect** y espera el indicador verde. El iPhone y el Mac tienen que verse en la red.

## Paso 5. Conecta las gafas Ray-Ban Meta

1. Instala la app **Meta AI** y empareja las gafas por Bluetooth.
2. Activa el **modo desarrollador**: Meta AI → Settings → tus gafas → Developer Mode.
3. Reinicia las gafas.
4. En [developers.meta.com](https://developers.meta.com) crea una app → Wearables → configuración de iOS (Team ID y Bundle ID `com.claudevision.app`) → crea una versión y asígnala a un canal de lanzamiento.
5. En VisionClaude: Settings → **Connect Glasses via Meta AI** y aprueba.
6. Cambia la fuente de cámara a **Meta Ray-Ban**.

Con las gafas el video es de 720p a 30 fps; con el iPhone, 1080p.

## Qué le puedes pedir

```
¿Qué estoy viendo?
```

```
Lee este letrero y tradúcelo al español.
```

```
¿Qué marca y qué producto es este?
```

```
Manda esto por correo a mi equipo.
```

El correo funciona si ya tienes un MCP de correo conectado en tu sesión.

## Permisos: empieza por lo seguro

Claude Code te pide aprobar cada acción. Para aprobar solo las respuestas, agrega en `.claude/settings.local.json`:

```json
{
  "permissions": {
    "allow": [
      "mcp__visionclaude__reply",
      "mcp__visionclaude__edit_message",
      "Read(~/.claude/channels/visionclaude/**)"
    ]
  }
}
```

El repo también muestra un modo que se salta todos los permisos. No lo recomiendo: cualquier cosa que vea la cámara podría terminar en una acción sin que la revises.

## Antes de usarlo en la calle

- Lo que mira la cámara se envía a Claude. No grabes a personas sin avisarles ni apuntes a documentos privados.
- Las gafas están sujetas a los términos de desarrollador de Meta.

=> [Ver el repo de VisionClaude](https://github.com/mrdulasolutions/visionclaude)

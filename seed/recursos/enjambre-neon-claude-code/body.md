Tu plan de Claude se acaba a media tarea porque Opus lo hace todo solo. Con este montaje, **Claude Opus 5.5 hace de jefe** dentro de Claude Code y reparte el trabajo pesado de lectura entre **agentes Gemini 4 Neon** que corren en paralelo con la **Antigravity CLI** de Google. Aquí tienes qué necesitas, el prompt **swarm-neon** listo para pegar y los tres pasos.

## Cómo funciona

| Pieza | Qué hace |
|---|---|
| **Claude Opus 5.5** (el jefe) | Parte tu tarea en 2 a 6 piezas, escribe un encargo por pieza, revisa lo que vuelve y **aplica él todos los cambios**. |
| **Gemini 4 Neon** (los trabajadores) | Leen el código en paralelo y responden con su parte (por ejemplo, un diff). **Solo leen**: no pueden escribir archivos. |
| **Antigravity CLI** (`agy`) | La herramienta de terminal de Google que lanza cada trabajador Neon. |

## Lo que necesitas

- **Claude Code** con acceso a **Opus 5.5**.
- **Google AI Pro o Ultra** (de pago): Gemini 4 Neon en Antigravity no está en el plan gratis.
- **Python 3** en tu equipo.

## Paso 1. Instala la Antigravity CLI

macOS y Linux:

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

Windows (PowerShell):

```
irm https://antigravity.google/cli/install.ps1 | iex
```

Luego escribe `agy` en la terminal: se abre el navegador para que entres con tu cuenta de Google.

=> [Página oficial de descarga de la Antigravity CLI](https://antigravity.google/download)

## Paso 2. Pega el prompt swarm-neon en Claude Code

Abre Claude Code en tu proyecto y pega esto tal cual. Claude crea el lanzador y la skill `/swarm`, y los prueba:

```
Crea una skill /swarm para Claude Code. Tú (Claude Opus 5.5) eres el jefe; los trabajadores son modelos Gemini 4 Neon que se ejecutan con la Antigravity CLI (comando agy). Construye dos archivos y pruébalos.

Datos de agy que ya están medidos (no los vuelvas a probar):
- Un trabajador se lanza así: agy --model <id> --output-format json --print-timeout <N>s -p=<prompt>
- El prompt va pegado al flag como un solo argumento (-p=<prompt>); no funciona como argumento aparte ni por stdin.
- La última línea de stdout es JSON con status, response y denied_actions; las demás líneas pueden no ser JSON.
- Sin interfaz, agy no puede escribir archivos: los trabajadores solo leen. No uses --dangerously-skip-permissions ni --mode plan.
- Cada trabajador gasta unos 25.000 tokens de entrada antes de empezar.
- Modelos: gemini-4-neon-low, gemini-4-neon-medium, gemini-4-neon-high, gemini-4-neon-xhigh.

1. Lanzador ~/.local/bin/neon-swarm-run (Python 3, solo biblioteca estándar, ejecutable):
   neon-swarm-run CARPETA [--model ID] [--max N] [--timeout SEGUNDOS]
   - Lanza en paralelo un trabajador por cada *.prompt.md de la CARPETA, desde el directorio actual. Por defecto: gemini-4-neon-high (la variable NEON_SWARM_MODEL lo cambia), 6 a la vez y 900 segundos.
   - Guarda la respuesta en <nombre>.out.md junto a cada prompt. Un trabajador está bien solo si status es SUCCESS y la respuesta no está vacía; si falla, guarda ahí las acciones denegadas y los últimos 2.000 caracteres de la salida.
   - Imprime "ok <ruta>" o "FAIL <ruta>" por trabajador. Sale con 0 si todos van bien, 1 si alguno falla y 2 si no hay prompts.

2. Skill ~/.claude/skills/swarm/SKILL.md con name: swarm, model: opus y una descripción que se active con /swarm y cuando pida subagentes Neon. Pasos para el jefe:
   - Tú repartes y tú editas. Los trabajadores Neon empiezan sin contexto y solo leen. No uses la herramienta Agent para ellos.
   - Parte la tarea en 2 a 6 piezas independientes. Si no se puede partir, dilo y hazla tú.
   - Crea una carpeta temporal y escribe un <pieza>.prompt.md por pieza que se entienda solo: objetivo, rutas exactas que leer, lo que ya se sabe y el formato de la respuesta (para cambios de código, un diff unificado).
   - Ejecuta neon-swarm-run <carpeta> desde el proyecto, lee todos los .out.md y repite o haz tú las piezas que fallen.
   - Comprueba en el código lo importante, aplica los cambios, verifica el resultado y responde con lo que hizo cada trabajador y lo que comprobaste.

Prueba: en una carpeta temporal con a.txt ("alpha=1") y b.txt ("beta=2"), lanza dos prompts con --model gemini-4-neon-low y confirma que las dos respuestas son correctas. Dime qué pasó y qué no probaste. Si ya existe ~/.claude/skills/swarm, enséñame lo que hay y pregúntame antes de reemplazarlo. Que quede pequeño: sin opciones extra ni archivos de configuración.
```

## Paso 3. Escribe /swarm y tu tarea

```
/swarm revisa el proyecto y arregla los tests que fallan
```

Opus reparte las piezas, los Neon las leen en paralelo y al final Opus te dice qué hizo cada uno y qué cambió.

## Cuánto cuesta (precios oficiales, noviembre de 2026)

| Modelo | Entrada / salida por millón de tokens |
|---|---|
| Claude Opus 5.5 | $4 / $20 |
| Gemini 4 Neon | $3 / $15 (un 25 % menos) |

Con el plan de Google, los trabajadores Neon gastan el uso de tu suscripción, no estos precios. Google no ha publicado un límite exacto de uso de Neon en Antigravity.

## Bueno saberlo

- **Opus sigue gastando tu plan de Claude:** reparte, revisa y edita. Lo que te ahorras es la lectura pesada, que la hacen los Neon.
- **Los Neon solo leen.** Todos los cambios los aplica Opus, así que tú revisas un solo lugar.
- **Cada trabajador gasta unos 25.000 tokens** antes de empezar: para tareas pequeñas no vale la pena; úsalo cuando la tarea se parta en varias piezas grandes.
- **En Windows** las rutas `~/.local/bin` y `/tmp` del prompt son de macOS y Linux: si lo usas en Windows, pídele a Claude que las adapte o úsalo dentro de WSL. No lo probé en Windows.

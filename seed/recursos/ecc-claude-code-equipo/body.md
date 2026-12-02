Usas Claude Code como un solo asistente que lo hace todo. **ECC** lo convierte en un equipo: trae **72 agentes, 328 skills y 99 comandos** para planear, revisar, cuidar la seguridad y aprender de lo que funciona. Aquí tienes qué es y **cómo instalarlo paso a paso**, con los datos revisados en el repositorio oficial (2 de diciembre de 2026).

## Qué es ECC en 30 segundos

| Dato | Valor | Fuente |
|---|---|---|
| Repositorio | `affaan-m/ECC` | GitHub |
| Estrellas | **315.277** (Claude Code oficial: 157.907) | GitHub, 02-12-2026 |
| Qué trae | **72 agentes**, **328 skills** y **99 comandos**, más hooks, reglas y memoria | Carpetas `agents/`, `skills/` y `commands/` del repo |
| Precio y licencia | Gratis, de código abierto (**MIT**) | GitHub |
| Autor | Affaan Mustafa, ganador del hackathon Anthropic x Forum Ventures (sep. 2025) | README del repo |
| Dónde funciona | Claude Code (y también Codex y Kimi Code con el asistente guiado) | README del repo |

## Cómo trabaja tu nuevo equipo

- **Un agente planea** el trabajo antes de construir nada (`planner`).
- **Otro revisa tu código** con un contexto limpio (`code-reviewer`).
- **Un escáner de seguridad** revisa tus prompts, tus hooks y tus secretos (`security-reviewer`).
- **Aprende:** guarda lo que funcionó y lo convierte en skills nuevas.

## Antes de empezar

Necesitas **Node.js 18 o más nuevo**, **Git** y **Claude Code 2.1 o más nuevo**. Abre PowerShell (Windows) o la Terminal (Mac) y comprueba que cada uno responda con un número de versión:

```
node --version
git --version
claude --version
```

Si alguno dice que no se encuentra, instálalo primero y vuelve a este paso.

## Paso 1: instálalo con un solo comando

```
npx ecc-universal@2.2.3 setup
```

El asistente guiado te hace unas preguntas. Para uso personal elige:

| Pregunta | Qué elegir | Por qué |
|---|---|---|
| Alcance | **Global user** | Queda disponible en todos tus proyectos |
| Hooks | **Standard** | Es el perfil recomendado para empezar |

Confirma y espera a que termine.

## Paso 2: comprueba que quedó activo

Abre una **sesión nueva** de Claude Code y escribe:

```
/plugin list
```

Tiene que salir **ecc@ecc** activado.

### Otra forma: desde dentro de Claude Code

Si prefieres no usar `npx`, escribe esto dentro de Claude Code:

```
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

**Elige un solo camino.** Si instalas de las dos formas, se duplican las cosas.

## Paso 3: pon a trabajar al equipo

Empieza por lo que necesitas, no por el catálogo entero:

| Lo que quieres hacer | Escribe | Agente que trabaja |
|---|---|---|
| Planear una función nueva | `/ecc:plan "tu función"` | planner |
| Escribir las pruebas primero | skill `tdd-workflow` | tdd-guide |
| Revisar código que acabas de escribir | `/code-review` | code-reviewer |
| Buscar fallos de seguridad | `/security-scan` | security-reviewer |
| Arreglar un build roto | `/build-fix` | build-error-resolver |
| Cerrar una sesión larga y guardar lo aprendido | `/learn-eval` | — |

## Paso 4: actualizar, reparar o quitarlo

Para actualizar o cambiar los hooks, vuelve a correr el mismo comando del paso 1. Si algo falla:

```
npx ecc-universal@2.2.3 doctor
npx ecc-universal@2.2.3 repair
npx ecc-universal@2.2.3 uninstall --dry-run
```

## Lo que debes saber

- **Instálalo solo desde canales oficiales:** el repositorio de GitHub, el paquete de npm `ecc-universal` o ecc.tools. El propio proyecto avisa de copias no oficiales que pueden traer malware.
- La versión fija del comando (`@2.2.3`) no es una auditoría: si te preocupa la seguridad, revisa el código antes de instalar.
- Las cifras de estrellas cambian cada día; las de esta guía son del 2 de diciembre de 2026.

=> [Abrir ECC en GitHub](https://github.com/affaan-m/ECC)

Le pides una app a tu IA con dos frases, empieza a tirar código y a la hora tienes algo que nadie pidió. **Spec Kit** es la herramienta **gratis y de código abierto** (licencia MIT) de **GitHub** que la frena: primero escribes **qué quieres**, la IA te pregunta lo que dejaste sin aclarar, se arma el plan y las tareas, y **recién entonces** construye.

> Fuente: repositorio github/spec-kit y su documentación, consultados el 29 de diciembre de 2026 (versión 1.5.1, más de 157 mil estrellas). Los comandos pueden cambiar entre versiones.

=> [Ver Spec Kit en GitHub](https://github.com/github/spec-kit)

## Lo que necesitas

- **Python 3.11 o superior**.
- **uv**, el instalador de herramientas de Python.
- Un agente de programación: **Claude Code, Codex, Gemini CLI, Copilot** u otro de los más de 40 compatibles.
- **En Windows: PowerShell 7 o superior.** El que viene con Windows (5.1) no sirve para los scripts de Spec Kit.
- macOS y Linux también funcionan.

=> [Instalar uv](https://docs.astral.sh/uv/getting-started/installation/)

## Instalación

Estos comandos van en la **terminal**, no en el chat de la IA. El ejemplo usa Claude Code:

```
uv tool install specify-cli
specify init mi-proyecto --integration claude
cd mi-proyecto
```

Con Codex cambia `claude` por `codex`; con Gemini CLI, por `gemini`.

**¿Ya tienes un proyecto?** Guarda primero un commit o una copia, entra a la carpeta y corre:

```
specify init --here --force --integration claude
```

`--force` escribe los archivos de Spec Kit encima de la carpeta actual; por eso la copia antes.

## Que lo instale tu agente

Abre tu agente en la carpeta donde quieras el proyecto y pégale esto:

```
Instala Spec Kit (https://github.com/github/spec-kit) siguiendo su README.
1. Revisa que tenga Python 3.11+, uv y, si estoy en Windows, PowerShell 7+. Si falta algo, dime qué y pide permiso antes de instalarlo.
2. Instala la CLI con: uv tool install specify-cli
3. Crea un proyecto nuevo llamado mi-proyecto con la integración del agente que estás usando (specify init).
4. No borres ni sobrescribas archivos míos. Al final dime qué comando de Spec Kit corro primero.
```

## Los comandos, en orden

Estos van en el **chat del agente**, **uno a la vez**, revisando lo que entrega cada uno antes de seguir.

| Orden | Comando (Claude Code) | Para qué sirve |
|---|---|---|
| 1 | `/speckit-constitution` | Las reglas del proyecto. Una sola vez. |
| 2 | `/speckit-specify` | Qué quieres y por qué. |
| 3 | `/speckit-clarify` | Opcional: te hace hasta 5 preguntas por ronda sobre lo que falta. |
| 4 | `/speckit-plan` | Con qué tecnología se construye. |
| 5 | `/speckit-tasks` | Divide el plan en tareas. |
| 6 | `/speckit-implement` | Construye. |
| 7 | `/speckit-converge` | Compara el código con lo pedido y anota como tareas lo que falte. |

Repite **implement** y **converge** hasta que converge diga `Converged`.

La forma de escribirlos cambia según el agente:

| Agente | Así se escribe |
|---|---|
| Claude Code | `/speckit-specify` |
| Codex | `$speckit-specify` |
| Gemini CLI | `/speckit.specify` |

## Un ejemplo completo

Una app para anotar los pedidos de un negocio pequeño:

```
/speckit-constitution Código simple, fácil de mantener y con pruebas en lo importante.
```

```
/speckit-specify Una app para anotar los pedidos de mi panadería: nombre del cliente, qué pidió, fecha de entrega y si ya pagó. Quiero ver primero los pedidos de hoy.
```

```
/speckit-clarify
```

```
/speckit-plan Una web sencilla que funcione en el celular, con la base de datos en SQLite.
```

```
/speckit-tasks
```

```
/speckit-implement
```

```
/speckit-converge
```

## Consejos

- En **specify** cuenta qué quieres y para quién, no con qué tecnología. Eso va en **plan**.
- Contesta bien las preguntas de **clarify**: es donde aparece lo que habías olvidado. Puedes correrlo varias veces antes del plan.
- Si algo es delicado, suma `/speckit-checklist` (revisa que lo pedido esté completo) y `/speckit-analyze` (busca contradicciones antes de construir). Los dos son opcionales.
- Spec Kit es gratis, pero el agente que uses gasta lo de tu plan.

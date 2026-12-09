**Herdr** es una app gratis y de código abierto (licencia Apache 2.0) para correr tus agentes de código en tu propio computador: Claude Code, Codex o cualquier programa de terminal, todos en un mismo lugar. Su repo principal tiene casi 55 mil estrellas en GitHub (54.968 al 9 de diciembre de 2026). Esta guía te lleva de cero a tu primer **equipo de agentes**: uno escribe, otro revisa y tú solo entras cuando alguno te necesita.

=> [Web oficial de Herdr](https://herdr.dev)

## Lo que necesitas

| Qué | Detalle |
|---|---|
| Sistema | Mac con Apple Silicon, Linux (x86_64 o arm64) o Windows (x86_64). |
| Agentes | Los que ya uses en la terminal: Claude Code, Codex u otro. Herdr no los reemplaza ni los envuelve; corre sus terminales. |
| Cuenta | No hace falta cuenta en Herdr. Cada agente usa su propia suscripción o clave. |
| Precio | Gratis. |

## Paso 1. Instala la app

**Mac:** Baja el `.dmg` desde la página de descarga y arrastra Herdr a Aplicaciones.

**Mac o Linux (terminal):**

```
curl -fsSL https://releases.herdr.dev/app/install.sh | sh
```

**Windows (PowerShell):**

```
powershell -c "irm https://releases.herdr.dev/app/install.ps1 | iex"
```

La app instala también **herdr-core**, el motor que mantiene vivas las terminales.

=> [Página de descarga](https://herdr.dev/download/)

## Paso 2. Abre tu primer agente

1. Abre Herdr y pulsa el **+** de la barra de pestañas.
2. Elige **Claude Code, Codex o el programa que quieras**.
3. Lo primero que le dices al agente es que lea el manual de Herdr:

```
> Read ~/.config/herdr-app/AGENTS.md
```

Desde ahí, tu agente sabe usar Herdr: si algo se puede hacer, sabe cómo; si no, te dice por qué.

## Paso 3. Mira quién te necesita

Cada terminal muestra su estado: **trabajando**, **terminó** o **te necesita**. El estado lo informa el propio programa a través de un protocolo abierto (OSC 7501); Herdr no lee la pantalla.

**Consejo:** organiza por proyecto y por tarea. Un espacio por repo y una pestaña por tarea te dejan ver todo de un vistazo.

## Paso 4. Haz que un agente lance a otro

Aquí está la magia: un agente puede arrancar a otro con el comando `hc` y pedirle que le avise al terminar. Pídeselo a Claude Code en lenguaje normal o deja que use el comando directamente. El ejemplo oficial:

```
hc run --bg --name review codex "review src/x.rs. Done: hc send $HC_TERMINAL_ID"
```

| Comando | Qué hace |
|---|---|
| `hc run --bg --name review …` | Arranca un agente en segundo plano con el nombre `review`. |
| `hc wait review` | Espera a que termine. |
| `hc read --lines 60 review` | Lee sus últimas 60 líneas. |
| `hc send review "also check the tests"` | Le manda otro mensaje. |
| `hc ls` | Muestra lo que está corriendo. |

Un prompt para tu primer equipo (pégaselo a Claude Code dentro de Herdr):

```
Implementa el cambio que te pida. Cuando termines, lanza a Codex en segundo plano con hc run para que revise tu diff, espera su revisión con hc wait, aplica lo que tenga sentido y avísame con un resumen de lo que cambió.
```

## Paso 5. Cierra la ventana sin miedo

Puedes cerrar la app, cerrar la terminal o actualizar: los agentes **siguen corriendo** y vuelves a ellos donde estaban. Un detalle: los ayudantes que lanzó un agente se detienen si ese agente se detiene.

## Paso 6. Llévalo al celular (opcional)

La app de Herdr para iPhone, iPad y Android se conecta a tus máquinas por SSH, sin cuenta. Fuera de casa, usa Tailscale o cualquier VPN. Mientras la tienes abierta, te avisa cuando un agente te necesita o termina.

=> [Herdr en el celular](https://herdr.dev/mobile/)

## Límites que conviene saber

- Los agentes de la app de escritorio y los de **Herdr TUI** (la versión de terminal original) no se ven entre sí.
- Los agentes que no informan su estado corren igual, pero sin indicador de estado.
- En Mac solo funciona con Apple Silicon.
- Cada agente sigue gastando de su propio plan (Claude, ChatGPT, etc.).

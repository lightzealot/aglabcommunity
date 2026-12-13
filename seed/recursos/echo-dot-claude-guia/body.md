## Qué es

**Echo Dot Assist** es un proyecto gratis y de código abierto (licencia MIT) que le quita el cerebro de Alexa a un Amazon Echo y lo convierte en un parlante de **Home Assistant**. Conserva el micrófono y la palabra de activación del Echo, pero ya no habla con Amazon: le habla a tu Home Assistant, y ahí tú eliges quién responde, por ejemplo **Claude**.

Al 13-12-2026 tiene unas 2.200 estrellas en GitHub y se actualiza casi a diario.

=> [Ver el proyecto en GitHub](https://github.com/Gamer92000/echo-dot-assist)

## Qué Echo te sirve

| Modelo | Estado (revisado el 13-12-2026) |
|---|---|
| Echo Dot 2.ª generación (2016) | Funciona, por micro-USB, sin soldar |
| Echo Dot 3.ª generación | Funciona (ojo: el de 2019-2020 con código C78MP8 y el que tiene reloj no sirven) |
| Echo 2.ª generación (2017) | Funciona, pero hay que abrirlo y soldar el USB |
| Echo Show 5 y Echo Show 8 (1.ª y 2.ª gen.) | Funcionan, por micro-USB, sin soldar |
| Echo Input (2018) | Funciona, sin parlante propio |
| Echo Dot 5.ª gen. y Echo 4.ª gen. | En pruebas: hay que soldar y la instalación es manual |

Antes de comprar uno usado, revisa el modelo exacto en la [lista de equipos compatibles](https://github.com/Gamer92000/echo-dot-assist#supported-echos).

## Lo que necesitas

| Requisito | Detalle |
|---|---|
| Un Echo compatible | Mientras más vieja su versión de software, más probable que se pueda desbloquear. **No lo configures con la app de Alexa ni lo conectes al wifi** antes de instalar: una actualización puede cerrar el desbloqueo |
| Un PC con Linux | Linux instalado o desde una memoria USB (no sirve macOS, máquina virtual ni WSL, porque el desbloqueo necesita USB directo). Si tu Echo ya está desbloqueado, también sirve Windows con Git Bash |
| Home Assistant 2026.8 o superior | Con un asistente de voz (Assist) que ya funcione: voz a texto, agente de conversación y texto a voz |
| Wifi normal | Con contraseña WPA2 o sin contraseña, que llegue a tu Home Assistant |

## Cómo instalarlo en 5 pasos

1. Abre **Claude Code** en tu PC con Linux y pégale el prompt de abajo: baja el proyecto y te acompaña en la instalación.
2. El instalador (`scripts/setup.sh`) revisa tu PC, baja lo que falta y te pide conectar el Echo por USB.
3. **El desbloqueo lo haces tú a mano**, siguiendo el hilo de XDA de tu modelo que te muestra el instalador. Ese paso no se automatiza por pedido de su autor. Borra el Echo, así que te pide escribir `yes` antes.
4. El instalador termina solo: pone el software, lo conecta a tu wifi y lo deja listo.
5. En Home Assistant aparece el Echo: agrégalo, elige tu asistente de voz y di «Alexa».

```
Clona https://github.com/Gamer92000/echo-dot-assist y léete el README y la página de mi modelo de Echo (es un Echo Dot de 3.ª generación; confírmalo conmigo antes de seguir). Revisa que mi PC cumpla los requisitos, instala lo que falte y corre scripts/setup.sh. Explícame cada paso antes de ejecutarlo y avísame cuando me toque hacer algo a mano, como el desbloqueo. No ejecutes nada que borre o desbloquee el Echo sin que yo te diga que sí.
```

## Ponle a Claude como cerebro

El Echo habla con el **asistente de voz de Home Assistant**. Para que responda Claude:

1. En Home Assistant, agrega la integración **Anthropic** con tu clave de la API de Claude (se paga por uso).
2. Crea o edita tu asistente de voz y elige a Claude como **agente de conversación**.
3. En el Echo, elige ese asistente. Desde ahí, lo que le digas al Echo lo contesta Claude, y puede prender luces, subir persianas o cambiar el termostato de todo lo que tengas en Home Assistant.

Si prefieres ChatGPT, el paso es el mismo con la integración de OpenAI.

## Lo que debes saber antes

- **Es bajo tu riesgo.** El propio proyecto avisa que su código lo escribió una IA (Claude), que no tiene auditoría y que la instalación puede dañar el Echo para siempre.
- **El desbloqueo es manual** y depende de la versión de software de tu Echo: si se actualizó, puede no funcionar.
- **Lo de «10 dólares»** es lo que suele costar un Echo Dot usado en Marketplace; los precios cambian según el país y el estado.
- **Seguridad:** antes de darle a Claude el control de cerraduras o de la puerta, piensa qué pasa si entiende mal una orden. Empieza por luces y música.

=> [Ver el proyecto en GitHub](https://github.com/Gamer92000/echo-dot-assist)

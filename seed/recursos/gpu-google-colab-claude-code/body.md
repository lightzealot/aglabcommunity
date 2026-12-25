¿Quieres correr un modelo de IA grande o renderizar una animación 3D y tu computador no puede? **Google Colab** te presta sus GPU desde el navegador, y con **Google AI Pro** recibes **200 unidades de cómputo** para usarlas. La más potente que verás mencionada es la **G4** (NVIDIA RTX PRO 6000, **96 GB** de memoria, el triple que una RTX 5090).

> Ojo antes de empezar: en agosto de 2026 Google dejó la G4 solo para el plan **Pro+** «por el momento» y dijo que quería devolverla a Pro. En diciembre hay usuarios de AI Pro que dicen recibirla, pero no es un anuncio oficial y **yo no la he probado en mi cuenta**. Si no te sale, mira la sección «Si no aparece la G4».

=> [Abrir Google Colab](https://colab.research.google.com)

## Lo que necesitas

- Un plan **Google AI Pro** (en la prueba gratis no aplica).
- Tener **18 años o más**.
- Estar en un país con Colab en Google One (Colombia, México, Argentina, Chile, Perú, Ecuador, España y Brasil, entre otros).
- En plan familiar, el beneficio de Colab es para el **titular** del plan.
- Solo funciona en la **web**.
- Para conectarlo con Claude Code: **Claude Code** instalado en tu computador, **git** y **uv**.

## Paso a paso: pide la GPU

| Paso | Qué haces |
|---|---|
| 1 | Entra a **colab.research.google.com** con la misma cuenta de Google de tu plan. |
| 2 | Pulsa **Nuevo cuaderno**. |
| 3 | Arriba, **Entorno de ejecución** → **Cambiar tipo de entorno de ejecución**. |
| 4 | En **Acelerador por hardware** elige la **GPU G4** (las otras se llaman «GPU T4», etc.) y pulsa **Guardar**. |
| 5 | Comprueba qué te dieron: escribe `!nvidia-smi` en una celda y ejecútala. |

Sin iniciar sesión solo verás CPU, GPU T4 y TPU v5e-1: es normal. Inicia sesión y vuelve a abrir el diálogo.

## Si no aparece la G4 o no hay cupo

**No sale en la lista:**
1. Revisa que estés en la cuenta del plan, y que el plan sea de pago (no la prueba gratis) y seas el titular.
2. Revisa que tu país esté en la lista de Google.
3. Si todo está bien, es posible que tu plan no la incluya hoy (la limitación a Pro+ de agosto). No pagues un plan mayor solo por una promesa: usa la GPU que sí aparezca (por ejemplo la T4) para probar.

**Sale, pero no te la asigna o se cierra:**
1. Google avisa que **no garantiza disponibilidad**, ni siquiera pagando. Inténtalo más tarde.
2. Elige otra GPU de la lista para no perder el rato.
3. Hay usuarios que cuentan que la G4 se desconecta a los pocos minutos: **guarda tus resultados** a medida que avanzas.

## Conéctala a Claude Code con Colab MCP

**Colab MCP** es la herramienta oficial de Google (código abierto, licencia Apache 2.0) que deja que Claude Code maneje un cuaderno de Colab. Funciona así: Claude corre en tu computador, se abre una pestaña de Colab en tu navegador y el trabajo pesado pasa en la GPU de Google.

=> [Ver Colab MCP en GitHub](https://github.com/googlecolab/colab-mcp)

Pégale esto a Claude Code:

```
Conecta Google Colab a Claude Code con Colab MCP (https://github.com/googlecolab/colab-mcp).
1. Revisa que tenga git y uv. Si falta uv, instálalo con: pip install uv
2. Agrega el servidor: claude mcp add --transport stdio colab-mcp -- uvx git+https://github.com/googlecolab/colab-mcp
3. Lee el README del repo, comprueba que no falte nada y dime cuándo reiniciar Claude Code.
4. No me pidas contraseñas: si se abre una pestaña de Colab, yo inicio sesión.
```

Reinicia Claude Code y pégale este segundo mensaje:

```
Abre la conexión con Colab (herramienta open_colab_browser_connection).
En la pestaña que se abra yo elegiré la GPU. Cuando te avise, ejecuta nvidia-smi y dime qué GPU quedó.
Si no es la que elegí, para y dímelo antes de gastar más unidades.
```

En la pestaña que se abre, repite el paso 3 y 4 (Entorno de ejecución → Cambiar tipo…): es un cuaderno nuevo.

## Qué pedirle

- «Descarga un modelo de IA abierto que quepa en la memoria de esta GPU y hazle tres preguntas.»
- «Renderiza esta animación 3D de Blender en la GPU y descárgame el video.»
- «Antes de empezar, dime cuántas unidades va a gastar aproximadamente y guarda el resultado en mi Drive.»

Cuando se apaga el entorno **se borran sus archivos**: descarga o guarda en Drive lo que quieras conservar.

## Créditos y cómo no gastarlos de más

- Con AI Pro son **200 unidades de cómputo** (la página de Google no detalla en esa frase cada cuánto se renuevan; revisa tu saldo en Colab).
- Medido por terceros, la G4 gasta unas **9 a 10 unidades por hora**, o sea cerca de **20 horas**. Es una estimación, no un dato de Google.
- Cuando se acaban, Colab vuelve a las reglas del plan gratis. No te llega una factura extra por eso.
- Al terminar, **Entorno de ejecución → Desconectarse y eliminar entorno de ejecución** para que deje de gastar.

## Fuentes (consultadas el 25 de diciembre de 2026)

- Google One, beneficios de Colab: https://support.google.com/googleone/answer/14534406
- Preguntas frecuentes de Colab (disponibilidad no garantizada): https://research.google.com/colaboratory/faq.html
- Aviso de agosto sobre la G4: https://github.com/googlecolab/colabtools/issues/6076
- Reporte de un usuario AI Pro con G4 en diciembre: https://github.com/googlecolab/colabtools/issues/6474
- G4 y sus 96 GB: https://cloud.google.com/blog/products/compute/g4-vms-powered-by-nvidia-rtx-6000-blackwell-gpus-are-ga
- Estimación de consumo: https://fastero.com/blog/colab-compute-units

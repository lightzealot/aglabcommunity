APInex es un servicio de terceros que te da **una sola API key** para usar varios modelos de IA, con un grupo gratis que incluye GPT-6 Luna, DeepSeek V4, GLM 5.3 y Qwen 3.8 Max. Aquí tienes el link, cómo sacar tu clave y cómo pegarla en Claude Code, Codex o tu app.

=> [Abrir APInex](https://apinex.bond)

**Antes de empezar:** no es de OpenAI, Anthropic ni Google, y no está afiliado a ellos. Todo lo que envíes pasa por sus servidores. Úsalo para pruebas y proyectos personales, y no le pases código privado, claves ni datos de clientes. No revisamos sus términos ni su política de datos: léelos antes de registrarte.

## Qué es gratis y qué no

| Dato (revisado el 28 de nov. de 2026) | Valor |
|---|---|
| Tokens diarios en modelos gratis | 25 millones, **después de una recarga única de $5 o más** |
| Check-in diario | Obligatorio si no tienes suscripción |
| Reinicio de la cuota | Cada día a las 00:00 UTC (7:00 p. m. en Bogotá) |
| Gasto de cuota | Cada modelo gratis multiplica el consumo entre ×1 y ×5 |
| Modelos `free/` sin suscripción | 11 (otros de la lista piden suscripción) |

Con un modelo ×4, tus 25 millones rinden como unos 6,25 millones de tokens reales. No comprobamos cuánto da una cuenta que nunca ha recargado.

## Modelos gratis sin suscripción

- GPT-6 Luna
- DeepSeek V4 Pro, V4 Flash y V4.1 Flash
- GLM 5.3, GLM 5.3 Flash y GLM 5.3 FlashX
- Qwen 3.8 Max
- Gemini 4 Hydrogen
- MiniMax M3.1 Flash
- Drex 2.0

La lista cambia. Mira la vigente, con su multiplicador, en [apinex.bond/models](https://apinex.bond/models).

## Paso 1. Crea tu cuenta

1. Entra a [apinex.bond](https://apinex.bond) y toca **Register**.
2. El registro es con Google y pide una cuenta personal `@gmail.com`. Usa una cuenta secundaria si no quieres ligar la principal.
3. Lee los términos y la política de privacidad antes de aceptarlos.

## Paso 2. Copia tu API key

En el panel, crea una clave y cópiala. Empieza por `sk-apx`. Guárdala como una contraseña: no la pegues en un chat ni la subas a GitHub.

La dirección compatible con OpenAI es:

```
https://api.apinex.bond/v1
```

## Paso 3. Pruébala

Pon tu clave en la primera línea y ejecuta en una terminal de Mac, Linux o Git Bash:

```
export APINEX_KEY="sk-apx-tu-clave"
curl https://api.apinex.bond/v1/chat/completions \
  -H "Authorization: Bearer $APINEX_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"free/glm-5.3","messages":[{"role":"user","content":"Responde solo: funciona"}]}'
```

## Paso 4. Úsala en Claude Code

Según la guía de APInex, bastan dos variables. Escríbelas **solo en la terminal donde vas a probar**, no en tu perfil: mientras estén activas, tus mensajes y tu código van a APInex.

```
export ANTHROPIC_BASE_URL="https://api.apinex.bond"
export ANTHROPIC_API_KEY="sk-apx-tu-clave"
claude --model free/glm-5.3
```

En PowerShell:

```
$env:ANTHROPIC_BASE_URL="https://api.apinex.bond"
$env:ANTHROPIC_API_KEY="sk-apx-tu-clave"
claude --model free/glm-5.3
```

Para volver a tu Claude normal, cierra esa terminal. Su web también ofrece un comando que descarga un script y lo ejecuta: no lo recomendamos, hazlo con las variables.

## Paso 5. Codex u otra app

La guía de APInex para Codex usa estas variables:

```
export OPENAI_BASE_URL="https://api.apinex.bond/v1"
export OPENAI_API_KEY="sk-apx-tu-clave"
```

Si tu versión de Codex no las toma, define el proveedor en su archivo de configuración. En cualquier otra app compatible con OpenAI, pega la dirección base, tu clave y el nombre del modelo.

No probamos estas configuraciones con una cuenta propia: salen de las guías de [apinex.bond/integrations](https://apinex.bond/integrations).

## Prompt para pedirle ayuda a tu agente

```
Quiero probar una API compatible con OpenAI en un proyecto de prueba, sin datos privados.
Dirección base: https://api.apinex.bond/v1
Modelo: free/glm-5.3
La clave está en la variable de entorno APINEX_KEY. No la escribas en ningún archivo.
Crea un script mínimo que haga una pregunta al modelo, muestre la respuesta y los tokens usados, y explique cualquier error en palabras simples.
```

## Si algo falla

- **401:** la clave está mal copiada o la revocaste.
- **No deja usar un modelo gratis:** revisa el check-in del día y si ese modelo pide suscripción.
- **Se acabó la cuota:** espera al reinicio o cambia a un modelo con multiplicador más bajo.
- **Respuestas lentas o caídas:** mira el estado del servicio en su web. No lo uses en nada que no pueda fallar.

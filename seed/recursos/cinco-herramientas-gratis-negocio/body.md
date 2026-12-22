Contestar mensajes, armar reportes y atender llamadas a mano te come el día. Estas **cinco herramientas de código abierto o código disponible** las puedes instalar en tu computador o en un servidor y hacen buena parte de ese trabajo.

> Datos de las páginas y repositorios oficiales, consultados el 22 de diciembre de 2026. Precios y licencias pueden cambiar.

## Las cinco y lo que reemplazan

| Herramienta | Para qué sirve | Reemplaza | Licencia |
|---|---|---|---|
| Chatwoot | WhatsApp, Instagram y Messenger en una sola bandeja | ManyChat | MIT (la carpeta enterprise tiene otra) |
| VoiceStudio | Voz con IA y doblaje en tu propio equipo | ElevenLabs | AGPL-3.0 |
| Metabase | Tableros de ventas o inventario | Power BI | AGPL (hay ediciones comerciales) |
| n8n | Agentes y automatizaciones | Zapier o Make | Sustainable Use License (no es open source estricto) |
| LiveKit | Agentes de voz que contestan y hacen llamadas | Vapi o Retell | Apache 2.0 |

## Cuánto puedes ahorrar (equipo de 5)

| Reemplaza | Plan comparado | USD al mes |
|---|---|---|
| ManyChat | Pro, pago anual (incluye 3 usuarios, no 5) | 29 |
| ElevenLabs | Creator, pago mensual | 22 |
| Power BI | Pro, 14 por persona x 5, pago anual | 70 |
| Zapier | Professional, desde, pago anual | 19,99 |
| Retell | Solo infraestructura de voz: 0,055 por minuto x 1.000 minutos | 55 |
| **Total** | **unos 2.351,88 al año** | **195,99** |

No descuenta lo que sigues pagando: servidor, API de WhatsApp, telefonía y modelos de IA.

## Lo que necesitas

- **Docker Desktop** (Windows o Mac) o Docker en Linux, para Chatwoot, Metabase y n8n.
- **Espacio:** VoiceStudio pide unos 10 GB libres en Windows 10/11 (x64). La GPU NVIDIA es opcional: funciona en el procesador, solo que más lento.
- **Ojo con los puertos:** Chatwoot y Metabase usan el 3000. En esta guía Metabase va en el **3001**.

## Que las instale tu agente (una a la vez)

Abre Claude Code, Codex o el agente que uses y pégale esto:

```
Quiero instalar en mi computador, de una en una y probando cada una antes de seguir:
1) n8n (puerto 5678), 2) Metabase (puerto 3001), 3) Chatwoot (puerto 3000),
4) VoiceStudio y 5) LiveKit.
Usa la documentación oficial de cada proyecto. Antes de cada paso dime qué vas a instalar.
Si falta Docker, dime cómo instalarlo. Crea las contraseñas y secretos en archivos locales,
no me los pidas en el chat ni los muestres. No expongas ningún puerto a internet.
```

## 1. n8n

```
docker volume create n8n_data
docker run -d --restart unless-stopped --name n8n -p 127.0.0.1:5678:5678 -e GENERIC_TIMEZONE="America/Bogota" -e TZ="America/Bogota" -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

Abre `http://localhost:5678`. Cambia la zona horaria por la tuya.

## 2. Metabase

```
docker run -d -p 127.0.0.1:3001:3000 --name metabase metabase/metabase
```

Abre `http://localhost:3001`. Trae una base interna (H2): si borras el contenedor, pierdes lo que hiciste. Para usarlo en serio, conéctalo a Postgres con las variables `MB_DB_*`.

=> [Instalar Metabase con Docker](https://www.metabase.com/docs/latest/installation-and-operation/running-metabase-on-docker)

## 3. Chatwoot

La guía oficial está pensada para Linux; en Windows usa Docker Desktop y, en PowerShell, `curl.exe -o` en lugar de `wget -O`.

```
wget -O .env https://raw.githubusercontent.com/chatwoot/chatwoot/develop/.env.example
wget -O docker-compose.yaml https://raw.githubusercontent.com/chatwoot/chatwoot/develop/docker-compose.production.yaml
```

Edita `.env` y `docker-compose.yaml` (contraseñas de Postgres y Redis, y los secretos) y luego:

```
docker compose run --rm rails bundle exec rails db:chatwoot_prepare
docker compose up -d
```

Queda en `http://localhost:3000`. Para conectar WhatsApp, Instagram y Messenger necesitas un dominio con HTTPS y las cuentas de Meta.

=> [Guía de Docker de Chatwoot](https://developers.chatwoot.com/self-hosted/deployment/docker)

## 4. VoiceStudio

En PowerShell (sin administrador):

```
irm https://voicestudio.sh/install.ps1 | iex
```

En Mac o Linux: `curl -fsSL https://voicestudio.sh/install | sh`. También hay instalador en las versiones publicadas del repositorio.

=> [VoiceStudio en GitHub](https://github.com/debpalash/VoiceStudio)

## 5. LiveKit

1. Descarga el servidor desde las versiones publicadas de LiveKit y pruébalo en tu equipo con `livekit-server --dev` (escucha en `127.0.0.1:7880`; las claves de prueba son solo para desarrollo).
2. Para crear tu primer agente de voz, la guía oficial usa LiveKit Cloud: instala la CLI, inicia sesión y crea el proyecto:

```
winget install LiveKit.LiveKitCLI
lk cloud auth
lk agent init mi-agente --template agent-starter-python
cd mi-agente
lk agent dev
```

Si lo quieres todo en tu servidor, necesitas tus propias claves de reconocimiento de voz, modelo y voz. Para llamadas telefónicas reales además se paga la telefonía.

=> [Servidor local](https://docs.livekit.io/home/self-hosting/local/)
=> [Primer agente de voz](https://docs.livekit.io/agents/start/voice-ai-quickstart/)

## Encendido 24/7 y límites

- En tu computador solo funcionan mientras está prendido. Para que contesten siempre, ponlas en un servidor (se paga aparte), con HTTPS y contraseñas fuertes, y con copias de seguridad.
- Aparte del servidor se pagan la **API de WhatsApp**, la **telefonía** y los **modelos de IA**.
- **n8n** permite usarlo en tu negocio, pero su licencia limita revenderlo como servicio. **Chatwoot** y **Metabase** tienen funciones de pago aparte.

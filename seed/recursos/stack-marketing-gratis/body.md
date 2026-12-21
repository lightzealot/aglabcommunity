¿Tu producto es bueno, pero tu marketing no vende? No necesitas contratar una agencia. Estas **5 herramientas de código abierto** hacen el trabajo de un equipo de marketing: editor de video, gestor de anuncios, analista, copywriter, community manager y email marketing.

> Fuente: repositorios de GitHub de cada proyecto (estrellas y licencia), consultados el 21 de diciembre de 2026. Las estrellas y las funciones pueden cambiar.

## Las 5 herramientas

| # | Puesto | Herramienta | Qué hace |
|---|---|---|---|
| 1 | Editor de video | **HyperFrames** (HeyGen) | Le pides el video a Claude Code y lo renderiza. |
| 2 | Gestor de anuncios | **Paid Ads** | Audita tus cuentas de Google, Meta y TikTok y te dice qué arreglar primero. |
| 3 | Analista y copywriter | **Marketing Skills** | Perfila a tu competencia y escribe tus páginas y textos con técnicas de respuesta directa. |
| 4 | Community manager | **Postiz** | Programa tus publicaciones en todas tus redes desde un solo lugar. |
| 5 | Email marketing | **Listmonk** | Envía tus correos y tu newsletter sin pagar por suscriptor. |

## 1. HyperFrames, tu editor de video

Proyecto de código abierto de **HeyGen** (111 mil estrellas, licencia Apache 2.0). Le describes el video a tu agente y lo arma y lo renderiza por ti.

- **Necesita:** Claude Code o Codex.

=> [HyperFrames en GitHub](https://github.com/heygen-com/hyperframes)

## 2. Paid Ads, tu gestor de anuncios

Plugin para Claude Code y Codex (11,9 mil estrellas, licencia MIT). Audita tus campañas de **Google, Meta y TikTok**, te dice qué está fallando y en qué orden arreglarlo.

- **Necesita:** Claude Code o Codex.

=> [Paid Ads en GitHub](https://github.com/AgriciDaniel/claude-ads)

## 3. Marketing Skills, tu analista y tu copywriter

Colección de skills de marketing (67,6 mil estrellas, licencia MIT): perfil de competidores, ingeniería inversa del marketing de otros, copywriting y optimización de conversión.

- **Necesita:** Claude Code o Codex.

=> [Marketing Skills en GitHub](https://github.com/coreyhaines31/marketingskills)

## 4. Postiz, tu community manager

Programador de publicaciones para todas tus redes (44,3 mil estrellas, licencia AGPL-3.0).

- **Necesita:** tu propio servidor para usarlo gratis. La versión en la nube de Postiz es de pago.

=> [Postiz en GitHub](https://github.com/gitroomhq/postiz-app)

## 5. Listmonk, tu email marketing

Gestor de newsletters y listas de correo (24,8 mil estrellas, licencia AGPL-3.0). No cobra por suscriptor.

- **Necesita:** tu propio servidor y un servicio **SMTP** para enviar los correos.

=> [Listmonk en GitHub](https://github.com/knadh/listmonk)

## Lo que te ahorras

| Puesto | Gratis con | Herramienta de pago equivalente (desde) |
|---|---|---|
| Editor de video | HyperFrames* | $20 al mes |
| Gestor de anuncios | Paid Ads* | $39 al mes |
| Analista de competencia | Marketing Skills* | $20 al mes |
| Copywriter | Marketing Skills* | $499 al mes |
| Community manager | Postiz** | $5 al mes por canal |
| Email marketing | Listmonk*** | $39 al mes |
| **Total** | | **$622 al mes** |

(*) Son gratis y de código abierto, pero funcionan dentro de Claude Code o Codex: necesitas tu suscripción de uno de los dos.

(**) Gratis si lo instalas en tu propio servidor: pagas el servidor.

(***) Igual que Postiz, en tu propio servidor, y además un servicio SMTP para enviar los correos, que puede costar según cuántos envíes.

Precios de entrada de herramientas de pago equivalentes, consultados en diciembre de 2026. El ahorro no incluye tu servidor ni tu suscripción de IA.

## Que tu agente las instale

Abre **Claude Code** o **Codex** y pégale esto:

```
Quiero instalar estas herramientas de marketing de código abierto.
Antes de instalar nada, lee el README de cada una y dime qué necesita:
1. HyperFrames: https://github.com/heygen-com/hyperframes
2. Paid Ads: https://github.com/AgriciDaniel/claude-ads
3. Marketing Skills: https://github.com/coreyhaines31/marketingskills
4. Postiz: https://github.com/gitroomhq/postiz-app
5. Listmonk: https://github.com/knadh/listmonk
Instala primero la 1, la 2 y la 3 siguiendo su README.
Para Postiz y Listmonk, explícame qué servidor necesito y cuánto cuesta antes de seguir; Listmonk además necesita un servicio SMTP.
No me pidas claves ni contraseñas en el chat: dime dónde pegarlas yo.
```

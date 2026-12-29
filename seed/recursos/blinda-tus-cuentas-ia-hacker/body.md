Hay una inteligencia artificial que, en algunas intrusiones, pasó del primer intento al **acceso privilegiado en menos de 3 horas**. No hace magia: aprovecha **claves viejas, puertas mal cerradas y cuentas que nadie recuerda**. Esta es la lista para cerrar las tuyas hoy.

## La lista de hoy (en este orden)

| # | Qué haces | Para qué |
|---|---|---|
| 1 | Activa la **verificación en dos pasos** en tu correo principal | Quien controla tu correo puede restablecer casi todo lo demás |
| 2 | Actívala también en banco, redes, WhatsApp, GitHub y tu dominio o hosting | La clave sola deja de bastar |
| 3 | **Actualiza** el sistema del celular y del computador, el navegador, el router y tus apps | Cierra fallas que ya son públicas |
| 4 | Cambia las **claves viejas o repetidas** y usa un gestor de contraseñas | Una filtración deja de abrir varias cuentas |
| 5 | Cierra **sesiones y equipos** que no reconozcas | Si alguien ya entró, lo sacas |
| 6 | Quita las **apps conectadas** que ya no usas | Son accesos que siguen vivos |
| 7 | **Revoca y crea de nuevo** tus claves de API y ponles un límite de gasto | Una clave robada la paga tu tarjeta |

### Enlaces oficiales para hacerlo

=> [Google: activar la verificación en dos pasos](https://support.google.com/accounts/answer/185839)

=> [Google: ver los equipos con acceso a tu cuenta](https://support.google.com/accounts/answer/3067630)

=> [Google: revisar apps conectadas](https://support.google.com/accounts/answer/13533235)

=> [GitHub: revisar apps autorizadas](https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/reviewing-your-authorized-oauth-apps)

Si puedes elegir, usa una **llave de seguridad, una passkey o una app de códigos** antes que el SMS. Y guarda los **códigos de respaldo** en un lugar seguro.

## Tus claves de IA

Si usas la API de Claude, OpenAI u otra:

1. Crea la clave nueva.
2. Cámbiala en tus proyectos y prueba que funcione.
3. Revoca la vieja.
4. Pon un **límite de gasto** y revisa el consumo.
5. Nunca la subas a GitHub ni la pegues en un chat: guárdala en variables de entorno.

=> [Buenas prácticas de claves de Claude](https://support.claude.com/en/articles/9767949-api-key-best-practices)

=> [Buenas prácticas de claves de OpenAI](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

## Si tienes una empresa

Esta lista se basa en el aviso del FBI sobre Artex, resumido en palabras sencillas y con consejos nuestros marcados como **(consejo nuestro)**:

- **Haz el inventario de todo lo que está en internet**, también los portales de proveedores, apps de empleados, sistemas viejos e integraciones.
- **Deja los paneles de administración, copias de seguridad y publicación** solo para redes de confianza.
- **Menos permisos:** cada persona y cada app con lo justo. Quita los accesos de exempleados y proveedores que ya no trabajan contigo **(consejo nuestro)**.
- **Busca claves escondidas** en código, variables de entorno y bases de datos, y cambia las que hayan quedado expuestas.
- **Pon límites y alertas** a lo que pueda sacar muchos datos de golpe.
- Ten **copias de seguridad** y prueba que se puedan restaurar **(consejo nuestro)**.

## Qué pasó con Artex

- Es una plataforma de **pruebas de seguridad con varios agentes de IA**. Un **desarrollador** la publicó gratis en GitHub en julio de 2026 y la retiró el **8 de octubre** tras reportes de abuso. Las copias siguen circulando.
- No trae modelo propio: se le conecta uno externo. Según el FBI, los modelos chinos son los más usados. CrowdStrike también halló sesiones de Claude Code en el ataque a bancos de Corea del Sur.
- Un solo grupo fue contra **unas 290 organizaciones en casi 60 países** (según CrowdStrike). También hubo ataques a bancos en Corea del Sur y a decenas de empresas en Japón.
- Sobre el sistema policial de Estados Unidos (NCIC) hay una **sospecha de funcionarios** publicada en prensa. El aviso del FBI sobre Artex **no** se lo atribuye.
- En otro ataque, de 2025, atacantes engañaron a Claude partiendo el trabajo en **tareas pequeñas** que parecían normales.

**Fuentes** (consultadas el 29 de diciembre de 2026):

=> [Aviso del FBI FLASH-20261113-001](https://www.ic3.gov/csa/2026/261113.pdf)

=> [Help Net Security: las organizaciones atacadas](https://www.helpnetsecurity.com/2026/12/21/vapor-panda-artex-ai-attacks/)

=> [BleepingComputer: el ataque a bancos de Corea](https://www.bleepingcomputer.com/news/security/hacker-used-artex-ai-and-claude-agents-to-target-south-korean-banks/)

=> [Anthropic: el ataque de 2025](https://www.anthropic.com/news/disrupting-AI-espionage)

## Si crees que ya entraron

1. Desde un equipo limpio, cambia la clave del **correo principal** y cierra todas las sesiones.
2. Revisa reenvíos, filtros, correos y teléfonos de recuperación que no reconozcas.
3. Revoca claves de API y apps conectadas.
4. Avisa a tu banco y **no borres** registros: sirven como evidencia.

Si ya activaste dos pasos y quieres revisar un servidor o tu WhatsApp, también tienes [Blinda tu servidor](https://comunidad.andresgomez.store/recursos/blinda-tu-servidor) y [Blinda tu WhatsApp](https://comunidad.andresgomez.store/recursos/blinda-tu-whatsapp).

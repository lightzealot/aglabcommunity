¿Quieres trabajar con IA y no tienes cómo demostrarlo? Esta es la ruta completa para pasar **de cero a desarrollador de Claude**: cursos **gratis** de la propia Anthropic, la documentación, tu primer agente y los 8 temas del examen oficial.

> Datos consultados en diciembre de 2026 en la guía oficial del examen (versión vigente desde el 7 de diciembre de 2026), Pearson VUE, Claude Academy y freeCodeCamp. Precios y requisitos pueden cambiar.

=> [Empezar en Claude Academy](https://academy.claude.com)

## La ruta en 5 pasos

| Paso | Qué haces | Costo |
|---|---|---|
| 1 | Cursos iniciales de Claude Academy | Gratis |
| 2 | Documentación de la API y tu primera llamada | Leer es gratis; usar la API se paga por consumo |
| 3 | Tu primer agente con Claude Agent SDK y MCP | Consumo de la API |
| 4 | Guía oficial del examen y curso de freeCodeCamp | Gratis |
| 5 | Examen oficial (solo empresas partner) | 125 USD |

**Lo que aprendes en los pasos 1 a 4 te sirve aunque no presentes el examen:** un agente que funciona y que puedes mostrar ya es una prueba de lo que sabes hacer.

## Paso 1. Claude Academy, desde cero

Haz estos cursos en orden. No necesitas experiencia para el primero.

| Curso | Lecciones | Duración | Para qué |
|---|---|---|---|
| Claude 101 | 13 | 2,5 h | Usar Claude bien en tareas reales |
| Claude Code 101 | 12 | 1,5 h | Programar con un agente en tu proyecto |
| Claude Platform 101 | 13 | 1,5 h | Conectar Claude a tus propias apps |

Si vienes de cero, suma AI Fluency, que también está en la Academy.

Pégale esto a Claude para armar tu plan:

```
Actúa como mi tutor para volverme desarrollador de Claude.
Mi nivel: [cero / sé algo de Python / ya programo].
Tengo [N] horas a la semana.
Arma un plan de 6 semanas con este orden:
1. Claude Academy: Claude 101, Claude Code 101, Claude Platform 101.
2. Documentación de la API: primera llamada, herramientas y salida estructurada.
3. Un agente propio con Claude Agent SDK y MCP.
4. Repaso de los 8 temas del examen CCDV-F.
Cada semana: qué estudio, qué construyo y cómo compruebo que lo entendí.
Hazme una pregunta por vez si te falta un dato.
```

## Paso 2. La documentación de la API

Aquí pasas de usar Claude a **meterlo dentro de una app**. Busca, en este orden: la guía de inicio rápido, el uso de herramientas y la salida estructurada.

=> [Abrir la documentación](https://platform.claude.com/docs/en/home)

- Guarda tu clave en una **variable de entorno**, nunca dentro del código ni en un chat.
- Pon un límite de gasto antes de hacer pruebas.
- Tu meta: una llamada que reciba una pregunta y devuelva una respuesta útil.

## Paso 3. Tu primer agente

**Claude Agent SDK** te da el ciclo del agente ya hecho. **MCP** es el estándar para conectarlo con otras apps y datos. Empieza con algo pequeño: un agente de soporte que consulte pedidos.

- [Documentación de Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)
- [Documentación de MCP](https://modelcontextprotocol.io)
- [Documentación de Claude Code](https://code.claude.com/docs/en/overview)

```
Ayúdame a construir mi primer agente de soporte con Claude Agent SDK.
Objetivo: responder «¿dónde está mi pedido?» con datos de prueba.
1. Crea una base de datos de ejemplo con 10 pedidos inventados.
2. Dale al agente una sola herramienta de lectura: buscar un pedido por número.
3. Si el pedido no existe, que lo diga; que nunca invente un estado.
4. Escribe 5 pruebas, incluida una pregunta trampa.
Usa la clave desde una variable de entorno y no me la pidas en el chat.
Explícame cada archivo en dos líneas.
```

## Paso 4. Los 8 temas del examen

La guía oficial dice exactamente qué se evalúa y cuánto pesa cada tema.

| # | Tema | Peso |
|---|---|---|
| 1 | Agentes y flujos de trabajo | 17 % |
| 2 | Aplicaciones e integración | 20 % |
| 3 | Claude Code | 8 % |
| 4 | Evaluación, pruebas y depuración | 10 % |
| 5 | Selección y optimización de modelos | 12 % |
| 6 | Prompts e ingeniería de contexto | 15 % |
| 7 | Seguridad | 8 % |
| 8 | Herramientas y MCP | 10 % |

Los tres que más pesan suman el **52 %**: aplicaciones e integración, agentes, y prompts con contexto. Empieza por ahí.

=> [Descargar la guía oficial del examen](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)

**freeCodeCamp** publicó un curso completo para este examen, de unas 8 horas, con Andrew Brown. Es gratis y está en inglés; YouTube permite activar subtítulos.

=> [Ver el curso en YouTube](https://youtu.be/C_1QKZAcJjk)

Practica con un simulacro. Adjunta el PDF de la guía y pega esto:

```
Hazme un simulacro del examen Claude Certified Developer - Foundations.
Te adjunto la guía oficial en PDF: úsala como única fuente.
Escribe 20 preguntas nuevas de opción múltiple, repartidas según el peso de los 8 temas.
Hazlas de una en una. Después de mi respuesta, dime si acerté y por qué.
Al final, dame mi porcentaje por tema y los 2 que debo repasar.
No digas que son preguntas reales del examen.
```

## Paso 5. El examen oficial

| Dato | Valor |
|---|---|
| Nombre | Claude Certified Developer - Foundations (CCDV-F) |
| Preguntas | 70 (60 cuentan para la nota) |
| Tiempo | 120 minutos |
| Para aprobar | 720 en una escala de 100 a 1.000 |
| Precio | 125 USD |
| Vigencia | 12 meses |
| Modalidad | En línea con supervisión o en centro de exámenes |

**Quién puede presentarlo hoy:** personas de empresas que están en la **Claude Partner Network**. No encontré una fecha anunciada para abrirlo a todo el público. La formación, en cambio, está abierta para ti desde ya.

- [Página del examen en Pearson VUE](https://www.pearsonvue.com/us/en/anthropic.html)
- [Programa de partners de Claude](https://claude.com/partners)

La guía recomienda al menos seis meses de trabajo práctico con Claude y manejar Python o TypeScript. Si empiezas de cero, no corras: construye primero.

## Si tu empresa no es partner

1. Termina los tres cursos de la Academy.
2. Publica tu agente en GitHub con un video corto de cómo funciona.
3. Explica en LinkedIn qué problema resuelve y qué aprendiste.
4. Pregunta en tu empresa si le interesa entrar al programa de partners.

## Lista para marcar

- [ ] Claude 101 terminado
- [ ] Claude Code 101 terminado
- [ ] Claude Platform 101 terminado
- [ ] Primera llamada a la API
- [ ] Agente con una herramienta y 5 pruebas
- [ ] Los 8 temas repasados
- [ ] Un simulacro con más de 80 %

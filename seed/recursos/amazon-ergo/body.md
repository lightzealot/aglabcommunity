Amazon acaba de lanzar **Ergo**, su primer modelo de **pesos abiertos**: lo puedes usar por API, probarlo en un chat o descargarlo. Aquí tienes **qué es, cuánto cuesta y 3 formas de probarlo hoy**, con los datos verificados en las fuentes oficiales (2 de diciembre de 2026).

## Qué es Ergo en 30 segundos

| Dato | Valor | Fuente |
|---|---|---|
| Lanzamiento | 1 de diciembre de 2026 | Amazon y TechCrunch |
| Tamaño | **1,1 billones de parámetros** (mezcla de expertos), **55.000 millones activos** por token | Ficha del modelo en AWS Bedrock |
| Contexto | **1 millón de tokens** de entrada, hasta 128.000 de salida | Ficha del modelo en AWS Bedrock |
| Velocidad | Más de **400 tokens por segundo** en Bedrock; «modo turbo» de **2.200 tokens/s** | AWS (el turbo está en vista previa limitada) |
| Pesos | Abiertos en Hugging Face: `Amazon-FMR/Ergo` | Hugging Face |
| Licencia | **Amazon Ergo Open-Weights License** (propia de Amazon, no es código abierto clásico) | Hugging Face |
| Para qué es bueno | Programación y tareas largas con agentes | Amazon |

Las cifras de velocidad y los benchmarks son **de Amazon**. Todavía no hay pruebas independientes que las confirmen.

## Forma 1: probarlo en un chat (la más rápida)

1. Entra en la página del modelo en Hugging Face.
2. Busca el recuadro **Inference Providers** y escribe tu mensaje en el chat.
3. Necesitas una cuenta de Hugging Face. El uso por proveedores puede tener costo según tu plan.

=> [Abrir Ergo en Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)

## Forma 2: usarlo por API con AWS Bedrock

Es la forma «oficial» y la que da la velocidad de la que habla Amazon.

1. **Cuenta de AWS:** si no tienes, créala en aws.amazon.com.
2. **Clave de API:** en la consola de Amazon Bedrock, entra en *API keys* y genera una clave de largo plazo.
3. **Instala el SDK** (sirve el de OpenAI):

```
pip install -U openai
```

4. **Guarda la clave** en la variable `AWS_BEARER_TOKEN_BEDROCK` y corre tu primera petición:

```
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://bedrock-runtime.us-west-2.amazonaws.com/openai/v1",
    api_key=os.environ["AWS_BEARER_TOKEN_BEDROCK"],
)

resp = client.chat.completions.create(
    model="global.amazon.ergo-1.0",
    messages=[{"role": "user", "content": "Escribe una función en Python que invierta un texto."}],
    reasoning_effort="medium",
    max_completion_tokens=8192,
)
print(resp.choices[0].message.content)
```

=> [Ver la ficha oficial del modelo en AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)

### Cuánto cuesta en Bedrock

| Tipo | Entrada (por millón de tokens) | Salida (por millón de tokens) |
|---|---|---|
| Global | **1,00 USD** | **3,00 USD** |
| Solo EE. UU. | 1,10 USD | 3,30 USD |

### Con tus herramientas de programación

Según AWS, Ergo funciona con **Codex, Kiro y OpenCode**, y con **Claude Code a través de un proxy LiteLLM**. La ficha del modelo enlaza la guía de configuración de cada una.

## Forma 3: descargarlo y correrlo en tus servidores

Los pesos son abiertos, así que lo puedes descargar, ajustar con tus datos y servirlo con **SGLang** o **vLLM**.

| Versión | Tamaño de descarga |
|---|---|
| MXFP4 (`Amazon-FMR/Ergo`) | 626 GB |
| MXFP8 (`Amazon-FMR/Ergo-mxfp8`) | 1,17 TB |
| BF16 (`Amazon-FMR/Ergo-bf16`) | 2,22 TB |

**Ojo:** con más de 600 GB solo en pesos, esto es para **servidores con GPU de centro de datos**, no para un computador normal. Para probarlo tú, usa la forma 1 o la 2.

## Lo que debes saber antes de usarlo

- El **modo turbo** (2.200 tokens/s) está en **vista previa limitada** y su precio aún no se anuncia.
- Solo trabaja con **texto** (no imágenes ni audio).
- La licencia es de Amazon: revísala antes de meterlo en un producto comercial.
- Las comparaciones con otros modelos las publicó Amazon; pruébalo con tus propias tareas antes de cambiarte.

## Fuentes

- [Anuncio oficial de Amazon](https://www.aboutamazon.com/amazon-ergo)
- [Ficha del modelo en AWS Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [Modelo en Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)
- [TechCrunch, 1 de diciembre de 2026](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)

---
title: "Amazon Ergo: o que é, quanto custa e 3 formas de testar hoje"
summary: "O primeiro modelo de pesos abertos da Amazon (1,1 trilhão de parâmetros): dados verificados, preço no Bedrock e 3 formas de testar (chat no Hugging Face, API no AWS Bedrock ou nos seus servidores). Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
A Amazon acaba de lançar o **Ergo**, seu primeiro modelo de **pesos abertos**: você pode usar por API, testar em um chat ou baixar. Aqui está **o que é, quanto custa e 3 formas de testar hoje**, com os dados verificados nas fontes oficiais (2 de dezembro de 2026).

## O Ergo em 30 segundos

| Dado | Valor | Fonte |
|---|---|---|
| Lançamento | 1º de dezembro de 2026 | Amazon e TechCrunch |
| Tamanho | **1,1 trilhão de parâmetros** (mistura de especialistas), **55 bilhões ativos** por token | Ficha do modelo no AWS Bedrock |
| Contexto | **1 milhão de tokens** de entrada, até 128.000 de saída | Ficha do modelo no AWS Bedrock |
| Velocidade | Mais de **400 tokens por segundo** no Bedrock; «modo turbo» de **2.200 tokens/s** | AWS (o turbo está em prévia limitada) |
| Pesos | Abertos no Hugging Face: `Amazon-FMR/Ergo` | Hugging Face |
| Licença | **Amazon Ergo Open-Weights License** (da própria Amazon, não é código aberto clássico) | Hugging Face |
| Para que é bom | Programação e tarefas longas com agentes | Amazon |

Os números de velocidade e os benchmarks são **da Amazon**. Ainda não há testes independentes que os confirmem.

## Forma 1: testar em um chat (a mais rápida)

1. Abra a página do modelo no Hugging Face.
2. Procure o quadro **Inference Providers** e escreva sua mensagem no chat.
3. Você precisa de uma conta no Hugging Face. O uso pelos provedores pode ter custo, conforme o seu plano.

=> [Abrir o Ergo no Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)

## Forma 2: usar por API com o AWS Bedrock

É a forma «oficial» e a que entrega a velocidade de que a Amazon fala.

1. **Conta da AWS:** se não tiver, crie em aws.amazon.com.
2. **Chave de API:** no console do Amazon Bedrock, abra *API keys* e gere uma chave de longo prazo.
3. **Instale o SDK** (o da OpenAI funciona):

```
pip install -U openai
```

4. **Salve a chave** na variável `AWS_BEARER_TOKEN_BEDROCK` e rode sua primeira requisição:

```
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://bedrock-runtime.us-west-2.amazonaws.com/openai/v1",
    api_key=os.environ["AWS_BEARER_TOKEN_BEDROCK"],
)

resp = client.chat.completions.create(
    model="global.amazon.ergo-1.0",
    messages=[{"role": "user", "content": "Escreva uma função em Python que inverta um texto."}],
    reasoning_effort="medium",
    max_completion_tokens=8192,
)
print(resp.choices[0].message.content)
```

=> [Ver a ficha oficial do modelo na AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)

### Quanto custa no Bedrock

| Tipo | Entrada (por milhão de tokens) | Saída (por milhão de tokens) |
|---|---|---|
| Global | **US$ 1,00** | **US$ 3,00** |
| Só EUA | US$ 1,10 | US$ 3,30 |

### Com suas ferramentas de programação

Segundo a AWS, o Ergo funciona com **Codex, Kiro e OpenCode**, e com o **Claude Code por meio de um proxy LiteLLM**. A ficha do modelo traz o link do guia de configuração de cada uma.

## Forma 3: baixar e rodar nos seus servidores

Os pesos são abertos, então você pode baixar, ajustar com seus dados e servir com **SGLang** ou **vLLM**.

| Versão | Tamanho do download |
|---|---|
| MXFP4 (`Amazon-FMR/Ergo`) | 626 GB |
| MXFP8 (`Amazon-FMR/Ergo-mxfp8`) | 1,17 TB |
| BF16 (`Amazon-FMR/Ergo-bf16`) | 2,22 TB |

**Atenção:** com mais de 600 GB só de pesos, isso é para **servidores com GPU de data center**, não para um computador comum. Para testar você mesmo, use a forma 1 ou 2.

## O que saber antes de usar

- O **modo turbo** (2.200 tokens/s) está em **prévia limitada** e o preço ainda não foi anunciado.
- Trabalha só com **texto** (sem imagens nem áudio).
- A licença é da Amazon: revise antes de colocar o modelo em um produto comercial.
- As comparações com outros modelos foram publicadas pela Amazon; teste com suas próprias tarefas antes de trocar.

## Fontes

- [Anúncio oficial da Amazon](https://www.aboutamazon.com/amazon-ergo)
- [Ficha do modelo no AWS Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [Modelo no Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)
- [TechCrunch, 1º de dezembro de 2026](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)

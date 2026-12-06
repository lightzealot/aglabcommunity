---
title: "IA sem censura no celular e sem internet: Off Grid passo a passo"
summary: "Instale o Off Grid (código aberto, grátis) e rode modelos de IA dentro do seu celular: chat, imagens, PDF e câmera no modo avião, sem conta e sem API key. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
**Off Grid** é um app de código aberto (licença MIT, 3.785 estrelas no GitHub em 6 de dezembro de 2026) que roda modelos de IA **dentro do seu celular**: conversa, gera imagens, lê PDF e enxerga pela câmera **sem internet**, sem conta e sem API key. Este guia leva você do zero até a primeira resposta no modo avião.

=> [Repositório oficial no GitHub](https://github.com/off-grid-ai/OGAM)

## O que você precisa

| O quê | Detalhe |
|---|---|
| Celular | iPhone (App Store) ou Android (APK oficial). Também roda em Mac com Apple Silicon. |
| Memória | Quanto mais RAM, maior o modelo. Um modelo de 4 GB ocupa uns 4 GB de RAM. |
| Espaço | Entre 1 e 5 GB por modelo. |
| Internet | Só para instalar o app e baixar os modelos. Depois, nada. |

## Passo 1. Instale o app

- **iPhone:** procure «Off Grid» na App Store ou use o link oficial.
- **Android:** baixe o APK da última versão no GitHub (Releases) e instale. Se o celular pedir, permita instalar apps dessa fonte só para este arquivo.

=> [App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)
=> [APK para Android (última versão)](https://github.com/off-grid-ai/OGAM/releases/latest)

## Passo 2. Deixe ele verificar seu celular

Ao abrir, o app detecta seu hardware (CPU, GPU ou NPU) e usa o motor mais rápido que funcionar. No gerenciador de modelos você vê quanta RAM cada um ocupa e pode ejetá-lo com um toque.

**Dica:** comece com um modelo pequeno (de 1 a 3 GB). Se rodar bem, aumente o tamanho.

## Passo 3. Baixe um modelo aberto

Pelo app você pode baixar modelos como **Qwen 3, Llama 3.2, Gemma 3 ou Phi-4**. Ele também aceita **qualquer arquivo `.gguf`** que você trouxer.

| Se o seu celular é… | Teste primeiro |
|---|---|
| Intermediário (6-8 GB de RAM) | Um modelo de 1-3B parâmetros, quantizado Q4 |
| Topo de linha (12 GB ou mais) | Um modelo de 4-8B parâmetros, quantizado Q4 |

## Passo 4. Modelos sem censura (com responsabilidade)

Os modelos «sem censura» são versões abertas das quais a comunidade removeu as recusas automáticas. Eles são publicados no **Hugging Face** em formato GGUF.

1. Abra o Hugging Face no navegador do celular.
2. Procure o nome do modelo base seguido de `abliterated GGUF` ou `uncensored GGUF`.
3. Baixe uma versão **Q4** do tamanho que seu celular aguenta.
4. No Off Grid, importe o arquivo `.gguf` dos seus downloads.

**Importante:** sem filtros não significa sem consequências. Use só para fins educativos e legais; o que você faz com as respostas é responsabilidade sua. Confira a licença de cada modelo antes de usar.

## Passo 5. Ative o modo avião e teste

Com o modelo carregado, ative o **modo avião** e escreva sua primeira pergunta. Se responder, você já tem sua IA privada: funciona num voo, no metrô ou no meio do mato.

Prompt de teste:

```
Você é meu assistente offline. Explique em 5 passos como organizar minha semana e termine com uma lista de tarefas para hoje.
```

## Passo 6. Imagens, PDF e câmera

- **Imagens:** gere imagens com Stable Diffusion no próprio celular (no Android com NPU Snapdragon leva de 5 a 10 s por imagem).
- **PDF:** anexe um PDF ao chat e peça um resumo. O texto é extraído no celular.
- **Câmera:** com um modelo de visão (por exemplo, Qwen3-VL ou Gemma 3n), aponte para um documento, um recibo ou uma cena e pergunte.

Prompt para PDF:

```
Resuma este documento em 5 pontos, diga as 3 datas ou números mais importantes e o que eu deveria fazer depois de ler.
```

## Privacidade: o que sai do seu celular

Segundo o repositório oficial, depois de baixar o modelo **nenhum dado sai do seu dispositivo**: nem para a OpenAI, nem para o Google, nem para ninguém. Atenção a duas funções que usam a rede se você ativá-las: a **busca na web** das ferramentas e a conexão com **servidores remotos** (Ollama ou LM Studio na sua rede).

## Limites que vale a pena saber

- Os modelos do celular são menores que o ChatGPT ou o Claude: vão bem para resumir, redigir e perguntar, mas raciocinam menos.
- Esquentam o celular e gastam bateria em sessões longas.
- O app é grátis; existe um plano **Pro** opcional (voz que responde, personas e ações) que você não precisa para nada deste guia.
- Desempenho de referência do repositório: 15-30 tokens por segundo em celulares topo de linha e 5-15 nos intermediários.

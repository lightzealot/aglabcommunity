---
title: "IA sem censura no seu PC e sem internet: Locally Uncensored passo a passo"
summary: "Instale o Locally Uncensored (código aberto, grátis no modo local) e tenha chat, imagens, vídeo e um agente de código no seu próprio computador, com modelos sem censura e sem internet depois de baixá-los. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
O **Locally Uncensored** é um estúdio de IA completo para o seu computador: chat, imagens, vídeo e um agente que programa, tudo em um só app. É de código aberto (licença AGPL-3.0, 5.852 estrelas no GitHub em 9 de dezembro de 2026, versão 3.1.6) e no modo local é **grátis, sem conta e sem limites de uso**. Este guia te leva do zero ao seu primeiro chat sem internet.

=> [Repositório oficial no GitHub](https://github.com/PurpleDoubleD/locally-uncensored)

## O que você precisa

| O quê | Detalhe |
|---|---|
| Sistema | Windows 10 ou 11, Linux (AppImage, .deb ou .rpm) ou macOS 14+ com Apple Silicon (em beta). |
| Só chat | Um modelo pequeno (3B) roda com 8 GB de RAM e sem placa de vídeo. Um 8B roda bem com uma placa de 6 GB. |
| Imagens | Placa de vídeo com 6 a 8 GB de VRAM. |
| Vídeo | Os modelos grandes (Wan, Hunyuan) pedem 12 GB de VRAM ou mais. |
| Internet | Só para instalar o app e baixar os modelos. Depois, não precisa. |

**Dica:** não se assuste com a tabela. O próprio app marca quais modelos cabem no seu computador antes de baixar.

## Passo 1. Baixe o instalador

Entre na página de **Releases** do repositório e baixe o arquivo do seu sistema:

| Sistema | Arquivo |
|---|---|
| Windows | `Locally.Uncensored_3.1.6_x64-setup.exe` (recomendado) |
| Linux | `.AppImage`, `.deb` ou `.rpm` |
| Mac (Apple Silicon, beta) | `LU_3.1.6_aarch64.dmg` |

=> [Baixar a versão mais recente](https://github.com/PurpleDoubleD/locally-uncensored/releases/latest)

**Se o Windows mostrar «O Windows protegeu o computador»:** é o SmartScreen. Aparece porque o instalador ainda não tem certificado de assinatura. Clique em **Mais informações** e depois em **Executar assim mesmo**. O instalador é compilado pelo GitHub Actions a partir do código público; se quiser conferir antes, o repositório explica como no `SECURITY.md`.

## Passo 2. Instale e deixe ele preparar o motor

Execute o instalador como qualquer programa. Ao abrir pela primeira vez, um assistente:

1. Procura se você já tem um motor de IA rodando no computador.
2. Se não houver nenhum, instala um com um clique (o próprio **LU Engine**).
3. Faz o mesmo com o **ComfyUI**, que é quem desenha as imagens e o vídeo.

Sem Docker, sem terminal e sem arquivos de configuração.

## Passo 3. Já usa Ollama ou LM Studio?

Não instale nada duas vezes. O app detecta **12 motores** que você já tenha: Ollama, LM Studio, Jan, GPT4All, KoboldCpp, llama.cpp, vLLM, LocalAI, text-generation-webui, TabbyAPI, Aphrodite e SGLang. Ele pode **vincular os modelos que você já baixou** com essas ferramentas, sem copiá-los.

## Passo 4. Escolha um modelo

Abra o gerenciador de modelos: ele marca quais cabem no seu computador e baixa com um clique. Alguns dos que o próprio repositório recomenda:

| Modelo | Download | Para quê |
|---|---|---|
| Llama 3.1 8B Abliterated | 5 GB | Rápido e confiável, o primeiro download de costume. |
| Qwen3-VL 8B Abliterated | 5 GB | Entende imagens com uma placa de 8 GB. |
| Gemma 4 12B Heretic | 7,4 GB | Com visão e uma «voz» diferente do Qwen. |
| Hermes 3 Llama 3.1 8B | 5 GB | Bom para dar ferramentas ao agente. |

**O que significa «sem censura»?** Os modelos *abliterated* têm removido dos pesos o comportamento de recusa que vinha de fábrica. Não é um truque que possa ser corrigido: respondem direto, sem «desculpe, não posso ajudar com isso».

**Importante:** sem filtros não significa sem consequências. Use só para fins educativos e legais. O que você faz com o modelo é responsabilidade sua.

## Passo 5. Converse, crie e programe

Tudo fica em abas da mesma janela, com os mesmos modelos:

- **Chat:** pergunte, envie uma imagem e pergunte sobre ela, converse com seus documentos, fale em vez de digitar e importe seus chats do ChatGPT, Claude ou Gemini.
- **Create:** texto para imagem, editar fotos com máscara, remover fundo, vídeo, animar uma imagem e música.
- **Code:** um agente que lê seu projeto, mostra as mudanças antes de aplicá-las e roda seus testes.
- **Agent:** pesquisa na web, lê e escreve arquivos e trabalha em segundo plano, sempre pedindo sua permissão.

## Passo 6. Desconecte e confira

Com o modelo já baixado, desligue o wi-fi e faça uma pergunta. No modo local o chat, o agente e a geração de imagens e vídeo rodam na sua máquina e **funcionam sem conexão**.

Para você saber: o app não tem analytics nem envia relatórios de erro, mas quando há internet ele **consulta o GitHub em busca de atualizações** (ao iniciar e no máximo a cada 6 horas). Em Configurações → Geral → Privacidade está a lista completa.

## Bom saber

- **O modo local é grátis.** Existe uma nuvem opcional (LU Cloud) para modelos que não cabem na sua placa, e essa é paga. Você não precisa dela.
- **Mac está em beta:** por enquanto só foi testado em um Mac.
- **Android:** existe um app para celular (APK), mas este guia é para o computador.
- **Antivírus:** alguns marcam o instalador por engano (falso positivo). O repositório explica como verificar o arquivo.

=> [Guia oficial com capturas (em inglês)](https://locallyuncensored.com/guide/)

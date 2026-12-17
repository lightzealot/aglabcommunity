---
title: "Seu próprio Ultron no PC, grátis e sem assinatura"
summary: "Como instalar o OpenUltron no Windows com o seu agente de programação, dar a ele um cérebro grátis da NVIDIA e usar até sem internet. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Ainda paga uma assinatura para falar com o seu computador? O **OpenUltron** é um assistente de voz **grátis e de código aberto** para **Windows 10/11**: você diz "Ultron", ele **responde em voz alta** e faz coisas no seu PC. Foi feito sobre o **OpenJarvis**, o projeto de Stanford, e **só obedece a você**: aprende a sua voz e ignora a TV.

> Fonte: README de codeWithNitish01/OpenUltron (licença Apache 2.0), consultado em 17 de dezembro de 2026. Os planos grátis dos modelos podem mudar.

=> [Ver o OpenUltron no GitHub](https://github.com/codeWithNitish01/OpenUltron)

## O que você pode dizer

| Você diz | O que acontece |
|---|---|
| "Ultron, what's the weather, and when's my first meeting?" | Responde em voz alta com a previsão do tempo e o seu Google Calendar. |
| "Ultron, any new mail from my boss?" | Lê o seu Gmail e deixa um rascunho. Nunca envia e-mails sozinho. |
| "Ultron, what's on my screen?" | Um modelo de visão **local** olha a sua tela e explica. A captura não sai do seu PC. |
| "Ultron, pilot mode" | Assume o mouse e usa apps e sites por você. |

Os comandos são em inglês: o projeto foi pensado nesse idioma. Ele também abre aplicativos, cria lembretes, muda o volume e responde pelo Telegram.

## O que você precisa

- **Windows 10 ou 11** e um microfone.
- **uv** (gerenciador de Python) e **Node.js 22+**.
- **Ollama** (opcional, recomendado) para usar sem internet.
- Uma **chave grátis da NVIDIA** para o cérebro na nuvem.
- **GPU não é obrigatória:** a voz é transcrita no processador. Uma GPU de 4 GB só deixa o modelo local mais rápido.

## Deixe o seu agente instalar (sem programar)

Abra o **Claude Code, o Codex** ou o agente de programação que você usa e cole isto:

```
Instale o OpenUltron no meu PC com Windows:
https://github.com/codeWithNitish01/OpenUltron
Siga o README e docs/getting-started/voice-assistant.md.
1. Verifique se tenho uv, Node.js 22+ e Ollama; se faltar algo, instale.
2. Clone o repositório, rode uv sync com os extras do README e npm install em frontend.
3. Baixe o modelo local: ollama pull qwen3.5:2b
4. Me guie para obter a minha chave grátis da NVIDIA e configurar o OmniRoute com o combo ultron-free.
5. Crie ~/.openjarvis/cloud-keys.env, mas NÃO me peça as chaves no chat: me diga onde colá-las eu mesmo.
6. No final, abra Start Ultron.cmd e me diga o que falar para testar.
```

## Um cérebro grátis com a NVIDIA

| Passo | O que você faz |
|---|---|
| 1 | Entre em **build.nvidia.com** com uma conta grátis de NVIDIA Developer. |
| 2 | Procure **Nemotron**, abra um modelo e clique em **Get API Key**. A chave começa com `nvapi-`. |
| 3 | Abra o **OmniRoute** em `http://127.0.0.1:20128`, adicione a NVIDIA com a sua chave e crie um combo chamado exatamente `ultron-free`. |
| 4 | Cole a chave em `C:\Users\<você>\.openjarvis\cloud-keys.env` como `NVIDIA_API_KEY=nvapi-…`. |

=> [Obter a chave grátis da NVIDIA](https://build.nvidia.com)

**Prefere outra IA?** Ele também aceita a sua chave do Gemini, OpenAI, Claude, GLM ou DeepSeek com duas linhas no arquivo de chaves (`ULTRON_PROVIDER=gemini` e `GEMINI_API_KEY=…`).

## Até sem internet

Sem conexão, o Ultron responde com um **modelo local do Ollama** (cerca de 2 GB):

```
ollama pull qwen3.5:2b
```

Teste: desconecte o cabo, desenhe algo e diga "Ultron, what's on my screen?". Sem internet ele demora um pouco mais (2 a 3 segundos até a primeira palavra).

## Seguro, e o que fazer se não funcionar

- **Aperte Esc duas vezes** ou mexa o mouse e o modo piloto para.
- Pede o seu "sim" antes de **comprar, enviar, apagar ou instalar**, e nunca digita senhas nem números de cartão.
- **Não reage a "Ultron":** feche a aba do HUD que está com o microfone ligado ou confira qual microfone está selecionado.
- **Respostas vazias:** deixe `OMNIROUTE_REASONING` sem definir.
- **Chaves "vencidas" ao reiniciar:** defina uma `STORAGE_ENCRYPTION_KEY` fixa em `~/.omniroute/.env` e coloque as chaves mais uma vez.
- O modo piloto só funciona no Windows; no macOS ou Linux, o servidor e o HUD rodam no navegador.

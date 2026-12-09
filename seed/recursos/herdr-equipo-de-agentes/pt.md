---
title: "Seu primeiro time de agentes de IA com o Herdr: Claude Code e Codex trabalhando juntos"
summary: "O Herdr é um app gratuito e de código aberto (Apache 2.0) que roda Claude Code, Codex ou qualquer agente de terminal no seu próprio computador. Instale, veja quem precisa de você, faça um agente lançar outro para revisar o trabalho e mantenha tudo rodando ao fechar a janela. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
O **Herdr** é um app gratuito e de código aberto (licença Apache 2.0) para rodar seus agentes de código no seu próprio computador: Claude Code, Codex ou qualquer programa de terminal, tudo num só lugar. O repositório principal tem quase 55 mil estrelas no GitHub (54.968 em 9 de dezembro de 2026). Este guia leva você do zero ao seu primeiro **time de agentes**: um escreve, outro revisa e você só entra quando algum precisa de você.

=> [Site oficial do Herdr](https://herdr.dev)

## O que você precisa

| O quê | Detalhe |
|---|---|
| Sistema | Mac com Apple Silicon, Linux (x86_64 ou arm64) ou Windows (x86_64). |
| Agentes | Os que você já usa no terminal: Claude Code, Codex ou outros. O Herdr não os substitui nem os envolve; ele roda os terminais deles. |
| Conta | Não precisa de conta no Herdr. Cada agente usa sua própria assinatura ou chave. |
| Preço | Grátis. |

## Passo 1. Instale o app

**Mac:** Baixe o `.dmg` na página de download e arraste o Herdr para Aplicativos.

**Mac ou Linux (terminal):**

```
curl -fsSL https://releases.herdr.dev/app/install.sh | sh
```

**Windows (PowerShell):**

```
powershell -c "irm https://releases.herdr.dev/app/install.ps1 | iex"
```

O app também instala o **herdr-core**, o motor que mantém os terminais vivos.

=> [Página de download](https://herdr.dev/download/)

## Passo 2. Abra seu primeiro agente

1. Abra o Herdr e toque no **+** da barra de abas.
2. Escolha **Claude Code, Codex ou o programa que quiser**.
3. A primeira coisa que você diz ao agente é para ler o manual do Herdr:

```
> Read ~/.config/herdr-app/AGENTS.md
```

A partir daí, seu agente sabe usar o Herdr: se algo pode ser feito, ele sabe como; se não, ele explica por quê.

## Passo 3. Veja quem precisa de você

Cada terminal mostra seu estado: **trabalhando**, **terminou** ou **precisa de você**. O próprio programa informa o estado por um protocolo aberto (OSC 7501); o Herdr não lê a tela.

**Dica:** organize por projeto e por tarefa. Um espaço por repositório e uma aba por tarefa deixam tudo visível num relance.

## Passo 4. Faça um agente lançar outro

Aqui está a mágica: um agente pode iniciar outro com o comando `hc` e pedir que ele avise ao terminar. Peça ao Claude Code em linguagem normal ou deixe que ele use o comando direto. O exemplo oficial:

```
hc run --bg --name review codex "review src/x.rs. Done: hc send $HC_TERMINAL_ID"
```

| Comando | O que faz |
|---|---|
| `hc run --bg --name review …` | Inicia um agente em segundo plano com o nome `review`. |
| `hc wait review` | Espera ele terminar. |
| `hc read --lines 60 review` | Lê as últimas 60 linhas. |
| `hc send review "also check the tests"` | Manda outra mensagem para ele. |
| `hc ls` | Mostra o que está rodando. |

Um prompt para o seu primeiro time (cole no Claude Code dentro do Herdr):

```
Implemente a mudança que eu pedir. Quando terminar, lance o Codex em segundo plano com hc run para revisar seu diff, espere a revisão com hc wait, aplique o que fizer sentido e me mande um resumo do que mudou.
```

## Passo 5. Feche a janela sem medo

Você pode fechar o app, fechar o terminal ou atualizar: os agentes **continuam rodando** e você volta para eles onde estavam. Um detalhe: os ajudantes que um agente lançou param se esse agente parar.

## Passo 6. Leve para o celular (opcional)

O app do Herdr para iPhone, iPad e Android se conecta às suas máquinas por SSH, sem conta. Fora de casa, use Tailscale ou qualquer VPN. Enquanto estiver aberto, ele avisa quando um agente precisa de você ou terminou.

=> [Herdr no celular](https://herdr.dev/mobile/)

## Limites que vale conhecer

- Os agentes do app de desktop e os do **Herdr TUI** (a versão de terminal original) não se enxergam.
- Agentes que não informam seu estado rodam normalmente, só que sem indicador.
- No Mac, só funciona com Apple Silicon.
- Cada agente continua gastando do próprio plano (Claude, ChatGPT etc.).

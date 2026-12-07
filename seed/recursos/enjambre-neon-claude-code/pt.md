---
title: "Um enxame de Gemini 4 Neon dentro do Claude Code, com o Opus 5.5 de chefe"
summary: "Como o Claude Opus 5.5 divide a sua tarefa entre agentes Gemini 4 Neon que rodam em paralelo com a Antigravity CLI do Google: o que você precisa, o prompt swarm-neon pronto para colar, os 3 passos, os preços oficiais e os limites. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
O seu plano do Claude acaba no meio da tarefa porque o Opus faz tudo sozinho. Com esta montagem, o **Claude Opus 5.5 é o chefe** dentro do Claude Code e distribui a leitura pesada entre **agentes Gemini 4 Neon** que rodam em paralelo com a **Antigravity CLI** do Google. Aqui está o que você precisa, o prompt **swarm-neon** pronto para colar e os três passos.

## Como funciona

| Peça | O que faz |
|---|---|
| **Claude Opus 5.5** (o chefe) | Divide a sua tarefa em 2 a 6 partes, escreve um pedido por parte, revisa o que volta e **aplica ele mesmo todas as mudanças**. |
| **Gemini 4 Neon** (os trabalhadores) | Leem o código em paralelo e respondem com a sua parte (por exemplo, um diff). **Só leem**: não conseguem escrever arquivos. |
| **Antigravity CLI** (`agy`) | A ferramenta de terminal do Google que lança cada trabalhador Neon. |

## O que você precisa

- **Claude Code** com acesso ao **Opus 5.5**.
- **Google AI Pro ou Ultra** (pago): o Gemini 4 Neon no Antigravity não está no plano grátis.
- **Python 3** no seu computador.

## Passo 1. Instale a Antigravity CLI

macOS e Linux:

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

Windows (PowerShell):

```
irm https://antigravity.google/cli/install.ps1 | iex
```

Depois digite `agy` no terminal: o navegador abre para você entrar com a sua conta do Google.

=> [Página oficial de download da Antigravity CLI](https://antigravity.google/download)

## Passo 2. Cole o prompt swarm-neon no Claude Code

Abra o Claude Code no seu projeto e cole isto do jeito que está. O Claude cria o lançador e a skill `/swarm`, e testa os dois:

```
Crie uma skill /swarm para o Claude Code. Você (Claude Opus 5.5) é o chefe; os trabalhadores são modelos Gemini 4 Neon executados com a Antigravity CLI (comando agy). Construa dois arquivos e teste.

Dados do agy que já estão medidos (não teste de novo):
- Um trabalhador roda assim: agy --model <id> --output-format json --print-timeout <N>s -p=<prompt>
- O prompt vai grudado na flag como um único argumento (-p=<prompt>); não funciona como argumento separado nem por stdin.
- A última linha do stdout é JSON com status, response e denied_actions; as outras linhas podem não ser JSON.
- Sem interface, o agy não consegue escrever arquivos: os trabalhadores só leem. Não use --dangerously-skip-permissions nem --mode plan.
- Cada trabalhador gasta cerca de 25.000 tokens de entrada antes de começar.
- Modelos: gemini-4-neon-low, gemini-4-neon-medium, gemini-4-neon-high, gemini-4-neon-xhigh.

1. Lançador ~/.local/bin/neon-swarm-run (Python 3, só biblioteca padrão, executável):
   neon-swarm-run PASTA [--model ID] [--max N] [--timeout SEGUNDOS]
   - Roda em paralelo um trabalhador para cada *.prompt.md da PASTA, a partir do diretório atual. Padrão: gemini-4-neon-high (a variável NEON_SWARM_MODEL troca), 6 ao mesmo tempo e 900 segundos.
   - Salva a resposta em <nome>.out.md ao lado de cada prompt. Um trabalhador está ok só se status for SUCCESS e a resposta não estiver vazia; se falhar, salve ali as ações negadas e os últimos 2.000 caracteres da saída.
   - Imprime "ok <caminho>" ou "FAIL <caminho>" por trabalhador. Sai com 0 se todos derem certo, 1 se algum falhar e 2 se não houver prompts.

2. Skill ~/.claude/skills/swarm/SKILL.md com name: swarm, model: opus e uma descrição que seja ativada com /swarm e quando eu pedir subagentes Neon. Passos para o chefe:
   - Você divide e você edita. Os trabalhadores Neon começam sem contexto e só leem. Não use a ferramenta Agent para eles.
   - Divida a tarefa em 2 a 6 partes independentes. Se não der para dividir, diga isso e faça você mesmo.
   - Crie uma pasta temporária e escreva um <parte>.prompt.md por parte que se entenda sozinho: objetivo, caminhos exatos para ler, o que já se sabe e o formato da resposta (para mudanças de código, um diff unificado).
   - Rode neon-swarm-run <pasta> a partir do projeto, leia todos os .out.md e repita ou faça você as partes que falharem.
   - Confira no código o que importa, aplique as mudanças, verifique o resultado e responda com o que cada trabalhador fez e o que você conferiu.

Teste: numa pasta temporária com a.txt ("alpha=1") e b.txt ("beta=2"), rode dois prompts com --model gemini-4-neon-low e confirme que as duas respostas estão corretas. Diga o que passou e o que não testou. Se ~/.claude/skills/swarm já existir, mostre o que tem lá e pergunte antes de substituir. Mantenha pequeno: sem opções extras nem arquivos de configuração.
```

## Passo 3. Digite /swarm e a sua tarefa

```
/swarm revise o projeto e corrija os testes que falham
```

O Opus distribui as partes, os Neon leem em paralelo e no final o Opus conta o que cada um fez e o que mudou.

## Quanto custa (preços oficiais, novembro de 2026)

| Modelo | Entrada / saída por milhão de tokens |
|---|---|
| Claude Opus 5.5 | $4 / $20 |
| Gemini 4 Neon | $3 / $15 (25% a menos) |

Com o plano do Google, os trabalhadores Neon usam a cota da sua assinatura, não esses preços. O Google não publicou um limite exato de uso do Neon no Antigravity.

## Bom saber

- **O Opus continua gastando o seu plano do Claude:** ele divide, revisa e edita. O que você economiza é a leitura pesada, que fica com os Neon.
- **Os Neon só leem.** O Opus aplica todas as mudanças, então você revisa um lugar só.
- **Cada trabalhador gasta cerca de 25.000 tokens** antes de começar: não vale a pena para tarefas pequenas; use quando a tarefa se dividir em várias partes grandes.
- **No Windows** os caminhos `~/.local/bin` e `/tmp` do prompt são de macOS e Linux: no Windows, peça ao Claude para adaptá-los ou use dentro do WSL. Não testei no Windows.

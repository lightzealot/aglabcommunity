---
title: "Seu Claude Code trabalha sozinho? Instale o ECC: 72 agentes, 328 skills e 99 comandos"
summary: "O setup de código aberto para Claude Code com mais estrelas no GitHub que o próprio Claude Code: o que é e como instalar passo a passo, com dados conferidos em 2 de dezembro de 2026. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta gratuita."
---
Você usa o Claude Code como um único assistente que faz tudo. O **ECC** transforma ele em uma equipe: traz **72 agentes, 328 skills e 99 comandos** para planejar, revisar, cuidar da segurança e aprender com o que funciona. Aqui está o que é e **como instalar passo a passo**, com os dados conferidos no repositório oficial (2 de dezembro de 2026).

## O ECC em 30 segundos

| Dado | Valor | Fonte |
|---|---|---|
| Repositório | `affaan-m/ECC` | GitHub |
| Estrelas | **315.277** (Claude Code oficial: 157.907) | GitHub, 02-12-2026 |
| O que traz | **72 agentes**, **328 skills** e **99 comandos**, além de hooks, regras e memória | Pastas `agents/`, `skills/` e `commands/` do repo |
| Preço e licença | Grátis, código aberto (**MIT**) | GitHub |
| Autor | Affaan Mustafa, vencedor do hackathon Anthropic x Forum Ventures (set. 2025) | README do repo |
| Onde funciona | Claude Code (e também Codex e Kimi Code com o assistente guiado) | README do repo |

## Como sua nova equipe trabalha

- **Um agente planeja** o trabalho antes de construir qualquer coisa (`planner`).
- **Outro revisa seu código** com um contexto limpo (`code-reviewer`).
- **Um scanner de segurança** revisa seus prompts, hooks e segredos (`security-reviewer`).
- **Ele aprende:** guarda o que funcionou e transforma em skills novas.

## Antes de começar

Você precisa do **Node.js 18 ou mais novo**, do **Git** e do **Claude Code 2.1 ou mais novo**. Abra o PowerShell (Windows) ou o Terminal (Mac) e confira se cada um responde com um número de versão:

```
node --version
git --version
claude --version
```

Se algum não for encontrado, instale primeiro e volte para este passo.

## Passo 1: instale com um único comando

```
npx ecc-universal@2.2.3 setup
```

O assistente guiado faz algumas perguntas. Para uso pessoal, escolha:

| Pergunta | O que escolher | Por quê |
|---|---|---|
| Escopo | **Global user** | Fica disponível em todos os seus projetos |
| Hooks | **Standard** | É o perfil recomendado para começar |

Confirme e espere terminar.

## Passo 2: confira se ficou ativo

Abra uma **sessão nova** do Claude Code e digite:

```
/plugin list
```

Tem que aparecer **ecc@ecc** ativado.

### Outra forma: de dentro do Claude Code

Se preferir não usar o `npx`, digite isto dentro do Claude Code:

```
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

**Escolha um caminho só.** Se instalar das duas formas, as coisas ficam duplicadas.

## Passo 3: coloque a equipe para trabalhar

Comece pelo que você precisa, não pelo catálogo inteiro:

| O que você quer fazer | Digite | Agente que trabalha |
|---|---|---|
| Planejar uma função nova | `/ecc:plan "sua função"` | planner |
| Escrever os testes primeiro | skill `tdd-workflow` | tdd-guide |
| Revisar o código que acabou de escrever | `/code-review` | code-reviewer |
| Procurar falhas de segurança | `/security-scan` | security-reviewer |
| Consertar um build quebrado | `/build-fix` | build-error-resolver |
| Fechar uma sessão longa e guardar o que aprendeu | `/learn-eval` | — |

## Passo 4: atualizar, reparar ou remover

Para atualizar ou mudar os hooks, rode de novo o mesmo comando do passo 1. Se algo falhar:

```
npx ecc-universal@2.2.3 doctor
npx ecc-universal@2.2.3 repair
npx ecc-universal@2.2.3 uninstall --dry-run
```

## O que você precisa saber

- **Instale só pelos canais oficiais:** o repositório do GitHub, o pacote do npm `ecc-universal` ou ecc.tools. O próprio projeto avisa sobre cópias não oficiais que podem ter malware.
- A versão fixa no comando (`@2.2.3`) não é uma auditoria: se a segurança te preocupa, revise o código antes de instalar.
- O número de estrelas muda todo dia; os desta guia são de 2 de dezembro de 2026.

=> [Abrir o ECC no GitHub](https://github.com/affaan-m/ECC)

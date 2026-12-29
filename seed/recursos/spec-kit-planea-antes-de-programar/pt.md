---
title: "Spec Kit: faça a sua IA planejar antes de programar"
summary: "A sua IA programa sem freio e uma hora depois você tem algo que ninguém pediu. Como instalar o Spec Kit, a ferramenta grátis do GitHub, e usar os comandos com um exemplo completo. O PDF está em espanhol e é baixado com a sua conta grátis."
---
Você pede um app para a sua IA em duas frases, ela sai jogando código e uma hora depois você tem algo que ninguém pediu. O **Spec Kit** é a ferramenta **grátis e de código aberto** (licença MIT) do **GitHub** que põe um freio nisso: primeiro você escreve **o que quer**, a IA pergunta o que ficou sem esclarecer, o plano e as tarefas são montados, e **só então** ela constrói.

> Fonte: repositório github/spec-kit e sua documentação, consultados em 29 de dezembro de 2026 (versão 1.5.1, mais de 157 mil estrelas). Os comandos podem mudar entre versões.

=> [Ver o Spec Kit no GitHub](https://github.com/github/spec-kit)

## O que você precisa

- **Python 3.11 ou superior**.
- **uv**, o instalador de ferramentas Python.
- Um agente de programação: **Claude Code, Codex, Gemini CLI, Copilot** ou outro dos mais de 40 compatíveis.
- **No Windows: PowerShell 7 ou superior.** O que vem com o Windows (5.1) não serve para os scripts do Spec Kit.
- macOS e Linux também funcionam.

=> [Instalar o uv](https://docs.astral.sh/uv/getting-started/installation/)

## Instalação

Estes comandos vão no **terminal**, não no chat da IA. O exemplo usa o Claude Code:

```
uv tool install specify-cli
specify init mi-proyecto --integration claude
cd mi-proyecto
```

Com o Codex troque `claude` por `codex`; com o Gemini CLI, por `gemini`.

**Já tem um projeto?** Faça antes um commit ou uma cópia, entre na pasta e rode:

```
specify init --here --force --integration claude
```

O `--force` grava os arquivos do Spec Kit por cima da pasta atual; por isso a cópia antes.

## Deixe o seu agente instalar

Abra o agente na pasta onde quer o projeto e cole isto:

```
Instale o Spec Kit (https://github.com/github/spec-kit) seguindo o README.
1. Verifique se tenho Python 3.11+, uv e, se eu estiver no Windows, PowerShell 7+. Se faltar algo, me diga o quê e peça permissão antes de instalar.
2. Instale a CLI com: uv tool install specify-cli
3. Crie um projeto novo chamado mi-proyecto com a integração do agente que você é (specify init).
4. Não apague nem sobrescreva arquivos meus. No final, me diga qual comando do Spec Kit rodo primeiro.
```

## Os comandos, em ordem

Estes vão no **chat do agente**, **um de cada vez**, revisando o resultado de cada um antes de seguir.

| Ordem | Comando (Claude Code) | Para que serve |
|---|---|---|
| 1 | `/speckit-constitution` | As regras do projeto. Uma única vez. |
| 2 | `/speckit-specify` | O que você quer e por quê. |
| 3 | `/speckit-clarify` | Opcional: faz até 5 perguntas por rodada sobre o que falta. |
| 4 | `/speckit-plan` | Com qual tecnologia será construído. |
| 5 | `/speckit-tasks` | Divide o plano em tarefas. |
| 6 | `/speckit-implement` | Constrói. |
| 7 | `/speckit-converge` | Compara o código com o pedido e anota como tarefas o que faltar. |

Repita **implement** e **converge** até o converge dizer `Converged`.

A forma de escrever muda conforme o agente:

| Agente | Como se escreve |
|---|---|
| Claude Code | `/speckit-specify` |
| Codex | `$speckit-specify` |
| Gemini CLI | `/speckit.specify` |

## Um exemplo completo

Um app para anotar os pedidos de um pequeno negócio:

```
/speckit-constitution Código simples, fácil de manter e com testes no que importa.
```

```
/speckit-specify Um app para anotar os pedidos da minha padaria: nome do cliente, o que pediu, data de entrega e se já pagou. Quero ver primeiro os pedidos de hoje.
```

```
/speckit-clarify
```

```
/speckit-plan Um site simples que funcione no celular, com banco de dados SQLite.
```

```
/speckit-tasks
```

```
/speckit-implement
```

```
/speckit-converge
```

## Dicas

- No **specify** diga o que quer e para quem, não a tecnologia. Isso vai no **plan**.
- Responda bem as perguntas do **clarify**: é onde aparece o que você tinha esquecido. Dá para rodar várias vezes antes do plano.
- Se algo for delicado, some `/speckit-checklist` (confere se o pedido está completo) e `/speckit-analyze` (procura contradições antes de construir). Os dois são opcionais.
- O Spec Kit é grátis, mas o agente que você usa gasta o seu plano.

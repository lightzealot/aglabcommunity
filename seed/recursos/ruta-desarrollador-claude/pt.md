---
title: "Do zero a desenvolvedor de Claude: o caminho completo"
summary: "Os cursos grátis da Anthropic em ordem, seu primeiro agente e os 8 temas do exame oficial, com 3 prompts para copiar. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Quer trabalhar com IA e não tem como provar o que sabe? Este é o caminho completo para ir **do zero a desenvolvedor de Claude**: cursos **grátis** da própria Anthropic, a documentação, seu primeiro agente e os 8 temas do exame oficial.

> Dados consultados em dezembro de 2026 no guia oficial do exame (versão vigente desde 7 de dezembro de 2026), Pearson VUE, Claude Academy e freeCodeCamp. Preços e requisitos podem mudar.

=> [Começar na Claude Academy](https://academy.claude.com)

## O caminho em 5 passos

| Passo | O que você faz | Custo |
|---|---|---|
| 1 | Cursos iniciais da Claude Academy | Grátis |
| 2 | Documentação da API e sua primeira chamada | Ler é grátis; o uso da API é pago |
| 3 | Seu primeiro agente com Claude Agent SDK e MCP | Uso da API |
| 4 | Guia oficial do exame e curso do freeCodeCamp | Grátis |
| 5 | Exame oficial (só empresas parceiras) | 125 USD |

**O que você aprende nos passos 1 a 4 vale mesmo sem fazer o exame:** um agente que funciona e que você pode mostrar já prova o que você sabe fazer.

## Passo 1. Claude Academy, do zero

Faça estes cursos em ordem. O primeiro não exige experiência.

| Curso | Aulas | Duração | Para quê |
|---|---|---|---|
| Claude 101 | 13 | 2,5 h | Usar bem o Claude em tarefas reais |
| Claude Code 101 | 12 | 1,5 h | Programar com um agente no seu projeto |
| Claude Platform 101 | 13 | 1,5 h | Conectar o Claude aos seus apps |

Se você está começando do zero, some o AI Fluency, que também está na Academy.

Cole isto no Claude para montar seu plano:

```
Atue como meu tutor para eu me tornar desenvolvedor de Claude.
Meu nível: [zero / sei um pouco de Python / já programo].
Tenho [N] horas por semana.
Monte um plano de 6 semanas nesta ordem:
1. Claude Academy: Claude 101, Claude Code 101, Claude Platform 101.
2. Documentação da API: primeira chamada, ferramentas e saída estruturada.
3. Um agente próprio com Claude Agent SDK e MCP.
4. Revisão dos 8 temas do exame CCDV-F.
Em cada semana: o que estudo, o que construo e como verifico se entendi.
Faça uma pergunta por vez se faltar algum dado.
```

## Passo 2. A documentação da API

Aqui você passa de usar o Claude a **colocá-lo dentro de um app**. Procure, nesta ordem: o guia de início rápido, o uso de ferramentas e a saída estruturada.

=> [Abrir a documentação](https://platform.claude.com/docs/en/home)

- Guarde sua chave em uma **variável de ambiente**, nunca no código nem em um chat.
- Defina um limite de gasto antes de testar.
- Sua meta: uma chamada que receba uma pergunta e devolva uma resposta útil.

## Passo 3. Seu primeiro agente

O **Claude Agent SDK** já traz o ciclo do agente pronto. O **MCP** é o padrão para conectá-lo a outros apps e dados. Comece pequeno: um agente de suporte que consulte pedidos.

- [Documentação do Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)
- [Documentação do MCP](https://modelcontextprotocol.io)
- [Documentação do Claude Code](https://code.claude.com/docs/en/overview)

```
Me ajude a construir meu primeiro agente de suporte com o Claude Agent SDK.
Objetivo: responder "onde está meu pedido?" com dados de teste.
1. Crie um banco de dados de exemplo com 10 pedidos inventados.
2. Dê ao agente uma única ferramenta de leitura: buscar um pedido pelo número.
3. Se o pedido não existir, ele deve dizer isso e nunca inventar um status.
4. Escreva 5 testes, incluindo uma pergunta capciosa.
Leia a chave de uma variável de ambiente e não a peça no chat.
Explique cada arquivo em duas linhas.
```

## Passo 4. Os 8 temas do exame

O guia oficial diz exatamente o que é avaliado e quanto pesa cada tema.

| # | Tema | Peso |
|---|---|---|
| 1 | Agentes e fluxos de trabalho | 17% |
| 2 | Aplicações e integração | 20% |
| 3 | Claude Code | 8% |
| 4 | Avaliação, testes e depuração | 10% |
| 5 | Seleção e otimização de modelos | 12% |
| 6 | Prompts e engenharia de contexto | 15% |
| 7 | Segurança | 8% |
| 8 | Ferramentas e MCP | 10% |

Os três de maior peso somam **52%**: aplicações e integração, agentes, e prompts com contexto. Comece por aí.

=> [Baixar o guia oficial do exame](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)

O **freeCodeCamp** publicou um curso completo para este exame, de cerca de 8 horas, com Andrew Brown. É grátis e está em inglês.

=> [Ver o curso no YouTube](https://youtu.be/C_1QKZAcJjk)

Pratique com um simulado. Anexe o PDF do guia e cole isto:

```
Faça comigo um simulado do exame Claude Certified Developer - Foundations.
Estou anexando o guia oficial em PDF: use-o como única fonte.
Escreva 20 perguntas novas de múltipla escolha, divididas pelo peso dos 8 temas.
Faça uma por vez. Depois da minha resposta, diga se acertei e por quê.
No final, me dê minha porcentagem por tema e os 2 que devo revisar.
Não diga que são perguntas reais do exame.
```

## Passo 5. O exame oficial

| Dado | Valor |
|---|---|
| Nome | Claude Certified Developer - Foundations (CCDV-F) |
| Perguntas | 70 (60 contam para a nota) |
| Tempo | 120 minutos |
| Para passar | 720 em uma escala de 100 a 1.000 |
| Preço | 125 USD |
| Validade | 12 meses |
| Modalidade | Online com supervisão ou em centro de provas |

**Quem pode fazer hoje:** pessoas de empresas que estão na **Claude Partner Network**. Não encontrei uma data anunciada para abrir a todo o público. A formação, por outro lado, já está aberta para você.

- [Página do exame na Pearson VUE](https://www.pearsonvue.com/us/en/anthropic.html)
- [Programa de parceiros do Claude](https://claude.com/partners)

O guia recomenda pelo menos seis meses de trabalho prático com o Claude e domínio de Python ou TypeScript. Se você começa do zero, não corra: construa primeiro.

## Se a sua empresa não é parceira

1. Termine os três cursos da Academy.
2. Publique seu agente no GitHub com um vídeo curto de como funciona.
3. Explique no LinkedIn que problema ele resolve e o que você aprendeu.
4. Pergunte na sua empresa se ela tem interesse no programa de parceiros.

## Lista para marcar

- [ ] Claude 101 concluído
- [ ] Claude Code 101 concluído
- [ ] Claude Platform 101 concluído
- [ ] Primeira chamada à API
- [ ] Agente com uma ferramenta e 5 testes
- [ ] Os 8 temas revisados
- [ ] Um simulado com mais de 80%

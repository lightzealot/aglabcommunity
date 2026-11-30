---
title: "Sua equipe de marketing com 36 agentes de IA no Claude Code"
summary: "Se você faz todo o marketing sozinho, aqui estão os 36 agentes do vídeo prontos para copiar: pesquisam, criam, publicam, respondem e medem, e nada sai sem sua aprovação. Publicar e medir exige conectar suas próprias contas. Leia o guia completo aqui; o PDF, o .zip com os 36 arquivos e o .md (todos em espanhol) são baixados com sua conta grátis."
---
Se você faz todo o marketing sozinho, este guia deixa uma equipe de **36 agentes de IA no Claude Code**: pesquisam, criam, publicam, respondem e medem, e **nada sai sem sua aprovação**. São os mesmos 36 do vídeo, prontos para copiar.

**Antes de começar:** é um sistema que você monta, não um app que se compra. Publicar, responder, medir vendas, o CRM e o calendário só funcionam com os conectores das suas próprias contas; sem eles, os agentes deixam tudo em rascunho. Os números do vídeo (a cafeteria, em pesos) são um exemplo com dados fictícios. Os nomes de pastas, arquivos e comandos ficam em espanhol para bater com o .zip.

## Como funciona o ciclo

| Quando | Quem trabalha | O que você recebe |
|---|---|---|
| Segunda | Pesquisa | O que seu público pergunta e os textos da semana |
| Terça a quinta | Conteúdo e Controle de marca | Peças prontas em `marketing/aprobar/LISTA.md` |
| Quando você aprova | Publicação e Comunidade | É agendado, publicado e os comentários são respondidos |
| Todos os dias | O ciclo e Vendas | Uma página «Bom dia»: o que funcionou, quem agendou e o que vem depois |
| Sexta | O ciclo | Relatório e plano da próxima semana com o que deu dinheiro |

**A regra que não se quebra:** só você move arquivos para `marketing/aprobado/`. Os publicadores leem apenas essa pasta.

## Os 36 agentes

### Pesquisa

| Agente | O que faz | Conector |
|---|---|---|
| **Caçador de tendências** | Procura quais temas do seu nicho estão subindo nesta semana (notícias, buscas, vídeos com mais visualizações que o normal). | busca na web |
| **Escuta de público** | Lê fóruns, Reddit e perguntas públicas para achar o que seu público pergunta com as próprias palavras. | busca na web |
| **Minerador de comentários** | Revisa os comentários das suas últimas publicações e tira dúvidas, objeções e pedidos repetidos. | conector do Instagram (opcional) |
| **Vigia da concorrência** | Olha o que seus concorrentes publicaram na semana e o que funcionou melhor que a média deles. | busca na web |
| **Redator de posts** | Com a pesquisa da semana, escreve roteiros curtos e legendas com gancho de dor, ideia clara e chamada para ação. | nenhum |
| **Redator de e-mails** | Transforma a melhor ideia da semana em um e-mail para sua lista: assunto, prévia e corpo curto. | nenhum (o Gmail é usado pela Newsletter) |

### Conteúdo

| Agente | O que faz | Conector |
|---|---|---|
| **Designer visual** | Propõe o design de cada peça: formato, texto na tela, cores da sua marca e referências. Se você tiver o conector, monta o rascunho do design. | Figma ou Canva (opcional) |
| **Montador de carrosséis** | Transforma uma ideia em um carrossel de 6 a 8 telas: gancho, uma ideia por tela e fechamento com chamada para ação. | nenhum |
| **Locução** | Gera a locução do roteiro aprovado com a sua voz ou a que você escolher. Avisa quantos créditos vai gastar antes de gerar. | conector do ElevenLabs |
| **Editor de vídeo** | Monta o corte do vídeo: ordem dos planos, legendas e tempos a partir do roteiro e da voz. | ffmpeg ou seu editor |
| **Controle de marca** | Revisa cada peça contra a sua marca: tom, palavras proibidas, promessas que você não pode cumprir, dados sem fonte e erros de ortografia. | Notion (opcional) |
| **Mesa de aprovação** | Junta tudo o que está pronto e apresenta em uma única lista para você decidir. Não aprova nada por você. | nenhum |

### Publicação

| Agente | O que faz | Conector |
|---|---|---|
| **Programador** | Coloca no calendário só o que está em `marketing/aprobado/`, nos dias e horários do plano. | Buffer ou outro agendador de redes |
| **Publicador TikTok** | Adapta e publica no TikTok a peça aprovada: texto, hashtags e capa. | conector do TikTok ou o agendador |
| **Publicador Reels** | Adapta e publica o reel aprovado no Instagram: legenda, capa e primeiro comentário se for o caso. | conector do Instagram ou o agendador |
| **Publicador Shorts** | Publica o vídeo aprovado como Short com título, descrição e tags. | conector do YouTube ou o agendador |
| **Publicador X** | Transforma a peça aprovada em um post ou fio para o X e publica. | conector do X ou o agendador |
| **Newsletter** | Envia o e-mail aprovado para sua lista no dia e hora do plano. Nunca para contatos que não se inscreveram. | sua ferramenta de e-mail |

### Comunidade

| Agente | O que faz | Conector |
|---|---|---|
| **Resposta a comentários** | Responde os comentários no seu tom e com dados de `marketing/marca.md` (horários, preços, envios). O que for delicado vai para o Escalonamento. | conector do Instagram |
| **Agente de mensagens** | Responde as mensagens diretas frequentes e entrega o recurso ou o link que pediram. | conector do Instagram |
| **Criador de FAQ** | Junta as perguntas repetidas de comentários e mensagens e escreve a resposta oficial. | Notion (opcional) |
| **Pede avaliações** | Pede aos clientes satisfeitos uma avaliação com o link direto, uma única vez por cliente. | Gmail e seu perfil do Google |
| **Captador de leads** | Quando alguém pede preço, horário ou informação, cria o contato no CRM com a origem. | HubSpot ou outro CRM |
| **Escalonamento** | Detecta reclamações, temas jurídicos, reembolsos ou mensagens que não sabe responder e passa para você, sem responder. | nenhum |

### O ciclo

| Agente | O que faz | Conector |
|---|---|---|
| **Analista de posts** | Mede cada publicação em 24 e 72 horas: visualizações, retenção, salvamentos, compartilhamentos e cliques. | Instagram, TikTok, YouTube ou Google Analytics |
| **Rastreador de receita** | Cruza as vendas com a publicação ou o e-mail que as trouxe (link com UTM ou cupom). | Stripe ou seu gateway de pagamento |
| **Rastreador de ligações** | Conta as ligações agendadas e de qual publicação ou e-mail cada pessoa veio. | Google Calendar |
| **Analista de e-mails** | Mede aberturas, cliques e respostas de cada e-mail e qual assunto funcionou melhor. | sua ferramenta de e-mail |
| **Relatório semanal** | Resume a semana em uma página: o que funcionou, o que não, quanto rendeu e o que repetir. | Notion (opcional) |
| **Alimentador do ciclo** | Pega o relatório e monta o plano da próxima semana: temas, formatos e dias, repetindo o que trouxe dinheiro ou ligações. | nenhum |

### Vendas

| Agente | O que faz | Conector |
|---|---|---|
| **Qualificador de leads** | Dá uma pontuação a cada contato novo pelo que fez (comentou, abriu e-mails, visitou a página de preços) e pelo perfil. | HubSpot ou outro CRM |
| **Agendador de ligações** | Propõe aos leads quentes horários livres do seu calendário. Usa só os blocos que você marcou para ligações. | Google Calendar |
| **Lembretes** | Envia o lembrete da ligação 24 horas e 1 hora antes, com o link da reunião. | Gmail |
| **Acompanhamento** | Depois de cada ligação, redige o follow-up com o que foi conversado e o próximo passo. | HubSpot ou outro CRM |
| **Link de pagamento** | Quando um cliente diz sim, prepara o link de pagamento com o produto e o preço da sua lista. Não muda preços. | Stripe |
| **Sincronizar CRM** | Mantém o CRM em dia: contatos novos, etapa de cada um, ligações e pagamentos. | HubSpot ou outro CRM |

## Passo 1. Instale a equipe (2 opções)

**Opção A, a rápida:** baixe `equipo36-agentes.zip` (abaixo, com sua conta grátis) e descompacte na pasta do seu projeto. Traz `.claude/agents/` com os 36 arquivos, o comando `/ciclo-marketing` e a pasta `marketing/`. Os arquivos estão em espanhol e mandam os agentes escreverem em espanhol; se você quer em português, use a opção B.

**Opção B, com um prompt:** abra o Claude Code na pasta do seu projeto e cole isto:

```
Crie neste projeto uma equipe de marketing com 36 subagentes do Claude Code.

1. Crie a pasta marketing/ com: investigacion, aprobar, aprobado, publicado, metricas, informes, ventas, comunidad e buenos-dias. Crie marketing/marca.md com meus dados (pergunte sobre negócio, público, tom, produtos, preços, canais e orçamento).
2. Crie um arquivo .claude/agents/<nome-em-minusculas-com-hifens>.md para cada agente da lista, com seu frontmatter (name, description) e estas instruções: quem é, o que faz, o que entrega e de qual conector precisa. Nos que não usam conectores, coloque tools: Read, Write, Edit, Glob, Grep, WebSearch, WebFetch.
3. Copie em todos estas regras:
Regras da equipe:
- Escreva em português do Brasil, com a marca e o tom de `marketing/marca.md`. Leia sempre esse arquivo primeiro.
- Nada é publicado, enviado nem cobrado sem um arquivo em `marketing/aprobado/`. Só a pessoa move arquivos para essa pasta.
- Se faltar um conector ou um dado, não invente: escreva o que precisa em `marketing/pendientes.md` e encerre.
- Não invente números. Se der um número, diga de onde vem e a data.
4. Crie o comando .claude/commands/ciclo-marketing.md que os coordene com estes modos: mañana, investigar, crear, publicar, comunidad, ventas e semana.

Os 36 agentes:
1. Caçador de tendências (Pesquisa): Procura quais temas do seu nicho estão subindo nesta semana (notícias, buscas, vídeos com mais visualizações que o normal). Entrega: marketing/investigacion/tendencias.md: 5 temas com link, data e por que servem para o seu público.
2. Escuta de público (Pesquisa): Lê fóruns, Reddit e perguntas públicas para achar o que seu público pergunta com as próprias palavras. Entrega: marketing/investigacion/preguntas.md: as 10 perguntas mais repetidas, com a frase exata e o link.
3. Minerador de comentários (Pesquisa): Revisa os comentários das suas últimas publicações e tira dúvidas, objeções e pedidos repetidos. Entrega: marketing/investigacion/comentarios.md: dúvidas agrupadas por tema e quantas vezes cada uma apareceu.
4. Vigia da concorrência (Pesquisa): Olha o que seus concorrentes publicaram na semana e o que funcionou melhor que a média deles. Entrega: marketing/investigacion/competencia.md: 5 peças com link, o gancho que usaram e o que você faria diferente.
5. Redator de posts (Pesquisa): Com a pesquisa da semana, escreve roteiros curtos e legendas com gancho de dor, ideia clara e chamada para ação. Entrega: Um arquivo por peça em marketing/aprobar/ com roteiro, legenda e hashtags.
6. Redator de e-mails (Pesquisa): Transforma a melhor ideia da semana em um e-mail para sua lista: assunto, prévia e corpo curto. Entrega: marketing/aprobar/correo-<data>.md com 3 assuntos para escolher.
7. Designer visual (Conteúdo): Propõe o design de cada peça: formato, texto na tela, cores da sua marca e referências. Se você tiver o conector, monta o rascunho do design. Entrega: Um briefing de design junto de cada peça em marketing/aprobar/.
8. Montador de carrosséis (Conteúdo): Transforma uma ideia em um carrossel de 6 a 8 telas: gancho, uma ideia por tela e fechamento com chamada para ação. Entrega: marketing/aprobar/carrusel-<tema>.md com o texto de cada tela.
9. Locução (Conteúdo): Gera a locução do roteiro aprovado com a sua voz ou a que você escolher. Avisa quantos créditos vai gastar antes de gerar. Entrega: O áudio em marketing/aprobar/ junto do roteiro.
10. Editor de vídeo (Conteúdo): Monta o corte do vídeo: ordem dos planos, legendas e tempos a partir do roteiro e da voz. Entrega: A lista de cortes (e o vídeo, se você tiver ffmpeg) em marketing/aprobar/.
11. Controle de marca (Conteúdo): Revisa cada peça contra a sua marca: tom, palavras proibidas, promessas que você não pode cumprir, dados sem fonte e erros de ortografia. Entrega: Uma nota «OK» ou «Mudar» com os motivos no final de cada peça.
12. Mesa de aprovação (Conteúdo): Junta tudo o que está pronto e apresenta em uma única lista para você decidir. Não aprova nada por você. Entrega: marketing/aprobar/LISTA.md: peça, canal, data proposta e a caixa para o seu OK.
13. Analista de posts (O ciclo): Mede cada publicação em 24 e 72 horas: visualizações, retenção, salvamentos, compartilhamentos e cliques. Entrega: marketing/metricas/posts.md: uma linha por peça e qual superou sua média.
14. Rastreador de receita (O ciclo): Cruza as vendas com a publicação ou o e-mail que as trouxe (link com UTM ou cupom). Entrega: marketing/metricas/ingresos.md: peça, vendas e dinheiro, com o método de atribuição.
15. Rastreador de ligações (O ciclo): Conta as ligações agendadas e de qual publicação ou e-mail cada pessoa veio. Entrega: marketing/metricas/llamadas.md.
16. Analista de e-mails (O ciclo): Mede aberturas, cliques e respostas de cada e-mail e qual assunto funcionou melhor. Entrega: marketing/metricas/correos.md.
17. Relatório semanal (O ciclo): Resume a semana em uma página: o que funcionou, o que não, quanto rendeu e o que repetir. Entrega: marketing/informes/semana-<data>.md.
18. Alimentador do ciclo (O ciclo): Pega o relatório e monta o plano da próxima semana: temas, formatos e dias, repetindo o que trouxe dinheiro ou ligações. Entrega: marketing/plan-semana.md, que a equipe de pesquisa lê na segunda.
19. Programador (Publicação): Coloca no calendário só o que está em `marketing/aprobado/`, nos dias e horários do plano. Entrega: marketing/publicado/calendario.md com canal, data e status.
20. Publicador TikTok (Publicação): Adapta e publica no TikTok a peça aprovada: texto, hashtags e capa. Entrega: Link da publicação em marketing/publicado/.
21. Publicador Reels (Publicação): Adapta e publica o reel aprovado no Instagram: legenda, capa e primeiro comentário se for o caso. Entrega: Link da publicação em marketing/publicado/.
22. Publicador Shorts (Publicação): Publica o vídeo aprovado como Short com título, descrição e tags. Entrega: Link da publicação em marketing/publicado/.
23. Publicador X (Publicação): Transforma a peça aprovada em um post ou fio para o X e publica. Entrega: Link da publicação em marketing/publicado/.
24. Newsletter (Publicação): Envia o e-mail aprovado para sua lista no dia e hora do plano. Nunca para contatos que não se inscreveram. Entrega: Confirmação do envio em marketing/publicado/.
25. Qualificador de leads (Vendas): Dá uma pontuação a cada contato novo pelo que fez (comentou, abriu e-mails, visitou a página de preços) e pelo perfil. Entrega: Pontuação e motivo no CRM e em marketing/ventas/leads.md.
26. Agendador de ligações (Vendas): Propõe aos leads quentes horários livres do seu calendário. Usa só os blocos que você marcou para ligações. Entrega: Convites em rascunho para o seu OK, ou enviados se você os deixou aprovados.
27. Lembretes (Vendas): Envia o lembrete da ligação 24 horas e 1 hora antes, com o link da reunião. Entrega: Registro de envios em marketing/ventas/recordatorios.md.
28. Acompanhamento (Vendas): Depois de cada ligação, redige o follow-up com o que foi conversado e o próximo passo. Entrega: Rascunho em marketing/aprobar/seguimiento-<nome>.md.
29. Link de pagamento (Vendas): Quando um cliente diz sim, prepara o link de pagamento com o produto e o preço da sua lista. Não muda preços. Entrega: O link em rascunho para o seu OK.
30. Sincronizar CRM (Vendas): Mantém o CRM em dia: contatos novos, etapa de cada um, ligações e pagamentos. Entrega: marketing/ventas/crm-cambios.md com o que foi alterado.
31. Resposta a comentários (Comunidade): Responde os comentários no seu tom e com dados de `marketing/marca.md` (horários, preços, envios). O que for delicado vai para o Escalonamento. Entrega: Respostas publicadas, ou em rascunho se você preferir revisar.
32. Agente de mensagens (Comunidade): Responde as mensagens diretas frequentes e entrega o recurso ou o link que pediram. Entrega: Registro em marketing/comunidad/mensajes.md.
33. Criador de FAQ (Comunidade): Junta as perguntas repetidas de comentários e mensagens e escreve a resposta oficial. Entrega: marketing/comunidad/faq.md, usado por Resposta a comentários e Agente de mensagens.
34. Pede avaliações (Comunidade): Pede aos clientes satisfeitos uma avaliação com o link direto, uma única vez por cliente. Entrega: Rascunhos de e-mail para o seu OK.
35. Captador de leads (Comunidade): Quando alguém pede preço, horário ou informação, cria o contato no CRM com a origem. Entrega: Contato novo no CRM e aviso ao Qualificador de leads.
36. Escalonamento (Comunidade): Detecta reclamações, temas jurídicos, reembolsos ou mensagens que não sabe responder e passa para você, sem responder. Entrega: marketing/comunidad/para-ti.md com a mensagem, o link e uma resposta sugerida.

Ao terminar, liste os arquivos criados e me diga quais conectores faltam.
```

Confira se ficaram: digite `/agents` no Claude Code e você deve ver os 36.

## Passo 2. Conte sobre sua marca

Preencha o `marketing/marca.md`. Todos os agentes leem antes de trabalhar:

```
# Minha marca (os 36 agentes leem)

- Negócio: <o que você vende e para quem>
- Público: <quem é, qual é a dor, como fala>
- Tom: <próximo, direto, especialista…>
- Palavras que nunca uso: <…>
- Produtos e preços vigentes: <lista>
- Dados para responder: horários, envios, devoluções, link de agendamento
- Canais: <Instagram, TikTok, YouTube, X, e-mail>
- Orçamento do mês: <valor>  ·  Quem decide é você; os agentes não gastam sem o seu OK
- Metas: <vendas, ligações, seguidores>
```

## Passo 3. Conecte suas contas

No Claude Code, `/mcp` mostra o que você tem conectado. Conecte só o que vai usar:

- **E-mail e calendário:** Gmail e Google Calendar.
- **Redes:** um agendador como o Buffer, ou o conector de cada rede (Instagram, TikTok, YouTube, X).
- **Vendas:** HubSpot (ou outro CRM) e Stripe.
- **Voz:** ElevenLabs, para a locução.
- **Design:** Figma ou Canva, opcional.

Sem um conector, o agente que precisa dele escreve em `marketing/pendientes.md` o que falta e não faz mais nada.

## Passo 4. Rode o ciclo

```
/ciclo-marketing investigar
/ciclo-marketing crear
```

Revise o `marketing/aprobar/LISTA.md`, mova o que gostar para `marketing/aprobado/` e depois:

```
/ciclo-marketing publicar
/ciclo-marketing comunidad
```

Na sexta, `/ciclo-marketing semana` deixa o relatório e o plano da próxima.

## Passo 5. Sua página de cada manhã

`/ciclo-marketing mañana` escreve `marketing/buenos-dias/<data>.md` com três blocos: o que funcionou, quem agendou e o que vem depois. Para sair sozinha todo dia às 7h:

- No app de desktop do Claude Code, crie uma tarefa agendada com o texto `/ciclo-marketing mañana`. **Seu computador precisa estar ligado** nesse horário.
- Se quiser que rode com o computador desligado, use uma rotina na nuvem (`/schedule` no Claude Code), que precisa do seu repositório no GitHub e dos conectores disponíveis lá.

## Limites honestos

- Os agentes erram: o Controle de marca e sua aprovação servem para isso. Leia antes de aprovar.
- A atribuição de vendas só é confiável se você usar links com UTM ou códigos por publicação.
- Cada rede tem regras de automação; publique em um ritmo normal e não envie mensagens para quem não escreveu para você.
- Gasta créditos: a voz e alguns conectores cobram por uso. A Locução avisa antes de gerar.

Abaixo, com sua conta grátis, você baixa o PDF, o .zip com os 36 arquivos e o .md com tudo em um único arquivo (todos em espanhol).

---
title: "5 plugins do ChatGPT para parar de fazer tudo na mão"
summary: "Gmail, Notion, Slack, Apify e Zernio dentro do ChatGPT: como conectar cada um e um prompt pronto para copiar em cada plugin. A Apify dá 5 USD de uso grátis por mês e o Zernio é grátis para até 2 contas. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
Se o seu dia vai embora em e-mails, anotações e mensagens, estes **cinco plugins do ChatGPT** te devolvem horas: Gmail, Notion, Slack, Apify e Zernio. Aqui está como conectar cada um e um prompt pronto para copiar. Dados conferidos em 13 de dezembro de 2026.

## O que você precisa

| O quê | Detalhe |
|---|---|
| ChatGPT | Uma conta. O Slack e os conectores próprios (Apify) pedem um plano pago do ChatGPT. |
| Contas | As de cada serviço: Gmail, Notion, Slack, Apify e Zernio. |
| Onde conectar | No ChatGPT: **Configurações > Plugins** (em inglês, *Settings > Plugins*). Em versões antigas do celular aparece como **Apps**. |
| Preço | Os plugins não custam nada a mais. A Apify dá 5 USD de uso grátis por mês e o Zernio é grátis para até 2 contas. |

## Como conectar um plugin

1. Abra o ChatGPT e entre em **Configurações > Plugins**.
2. Procure o plugin e toque em **Install plugin** se aparecer.
3. Toque em **Connect** e entre com a conta que tem suas informações.
4. Em um chat novo, peça a tarefa em linguagem normal. Antes de qualquer ação com efeito fora do ChatGPT, ele pede sua permissão.

=> [Ajuda oficial da OpenAI: plugins e apps conectados](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt)

## 1. Gmail: sua caixa de entrada limpa toda manhã

Conecte em **Configurações > Plugins > Gmail**. O ChatGPT lê e pesquisa seu e-mail; você decide o que responder.

```
Revise meus e-mails das últimas 24 horas. Separe em: urgente, responder hoje, pode esperar e propaganda. Para cada e-mail de "responder hoje", escreva um rascunho de resposta curto, cordial e no meu tom, pronto para copiar.
```

## 2. Notion: de anotações bagunçadas a tarefas

Conecte em **Configurações > Plugins > Notion > Connect**. Dependendo da sua conta e das suas permissões, o ChatGPT pode ler suas páginas e também criar ou atualizar páginas (sempre pede aprovação).

```
Leia minha página do Notion "Anotações da semana". Transforme tudo o que estiver bagunçado em uma lista de tarefas com: tarefa, prioridade (alta, média, baixa), data sugerida e próximo passo concreto. Se puder, crie isso como uma página nova chamada "Tarefas desta semana".
```

## 3. Slack: fique em dia em um minuto

Conecte em **Configurações > Plugins > Slack > Connect** (pede plano pago do ChatGPT). Ele pesquisa nos canais, threads e mensagens diretas a que você já tem acesso.

```
Revise o canal #general e minhas mensagens diretas de hoje. O que decidimos enquanto eu estava fora? Me dê: decisões tomadas, tarefas atribuídas a mim, perguntas feitas para mim e quem está esperando minha resposta.
```

## 4. Apify: clientes do Google Maps e de olho na concorrência

A Apify não está na lista de plugins: ela entra como **conector próprio** (servidor MCP). Você precisa do **modo desenvolvedor** do ChatGPT, que pede plano pago.

1. No ChatGPT, ative o **modo desenvolvedor** (Developer mode).
2. Vá em **Settings > Apps & Connectors > Create**. Se não aparecer **Create**, ative o modo desenvolvedor ou recarregue a página.
3. Preencha os campos: nome `apify-mcp`, uma descrição e em **MCP Server URL** cole:

```
https://mcp.apify.com
```

4. Em autenticação escolha **OAuth**, toque em **Create** e autorize com sua conta da Apify.
5. Em um chat novo, toque em **+** ao lado da caixa de texto, entre em **More** e escolha seu conector da Apify.

O plano **Free** da Apify traz **5 USD de uso que se renovam todo mês**, sem cartão (apify.com/pricing, 13-12-2026).

```
Use a Apify para tirar do Google Maps os 30 primeiros resultados de "dentistas em São Paulo": nome, telefone, site, nota e número de avaliações. Organize em uma tabela e marque os que não têm site: esses são meus melhores clientes em potencial.
```

=> [Guia oficial da Apify para o ChatGPT](https://docs.apify.com/integrations/chatgpt)

## 5. Zernio: agende suas redes e veja o que funcionou

No ChatGPT abra **Plugins**, procure **Zernio**, toque em **Install plugin** e depois em **Authorize**. Não precisa colar nenhuma chave. O Zernio é **grátis para até 2 contas** (zernio.com/pricing, 13-12-2026).

```
Mostre como foram minhas publicações do Instagram nos últimos 30 dias, em uma tabela por semana. Diga qual foi a melhor e por que você acha que funcionou. Depois escreva 3 publicações no mesmo estilo e agende para terça, quinta e sábado às 19h; antes de agendar, me mostre o texto final.
```

=> [Zernio para o ChatGPT](https://zernio.com/chatgpt)

## Limites que vale a pena saber

- **Gmail:** o certo é que ele lê e pesquisa seu e-mail. Se sua conexão não oferecer salvar rascunhos, o ChatGPT te dá o texto para copiar e colar.
- **Notion:** criar ou editar páginas depende da sua conta, das suas permissões e da configuração do espaço de trabalho.
- **Slack:** pede plano pago do ChatGPT e só vê o que você já pode ver.
- **Apify:** os conectores próprios exigem modo desenvolvedor. As ferramentas do conector não mudam depois de criado: se quiser outras, crie um novo. Cada busca gasta dos seus 5 USD do mês.
- **Zernio:** o plugin do ChatGPT só publica, agenda e lê métricas. Mensagens diretas, comentários e anúncios não fazem parte do plugin.
- Os nomes dos menus mudam com as versões do ChatGPT; se não encontrar algum, procure em **Configurações**.

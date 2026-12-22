---
title: "5 ferramentas grátis para parar de fazer mensagens, relatórios e ligações na mão"
summary: "Como instalar Chatwoot, VoiceStudio, Metabase, n8n e LiveKit no seu computador ou num servidor, o que cada uma substitui, quanto você pode economizar e o que se paga à parte. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Responder mensagens, montar relatórios e atender ligações na mão consome o seu dia. Estas **cinco ferramentas de código aberto ou código disponível** rodam no seu computador ou num servidor e fazem boa parte desse trabalho.

> Dados das páginas e repositórios oficiais, consultados em 22 de dezembro de 2026. Preços e licenças podem mudar. O PDF para baixar está em espanhol.

## As cinco e o que substituem

| Ferramenta | Para que serve | Substitui | Licença |
|---|---|---|---|
| Chatwoot | WhatsApp, Instagram e Messenger em uma só caixa de entrada | ManyChat | MIT (a pasta enterprise é diferente) |
| VoiceStudio | Voz com IA e dublagem no seu próprio computador | ElevenLabs | AGPL-3.0 |
| Metabase | Painéis de vendas ou estoque | Power BI | AGPL (há edições comerciais) |
| n8n | Agentes e automações | Zapier ou Make | Sustainable Use License (não é open source estrito) |
| LiveKit | Agentes de voz que atendem e fazem ligações | Vapi ou Retell | Apache 2.0 |

## Quanto você pode economizar (equipe de 5)

| Substitui | Plano comparado | USD por mês |
|---|---|---|
| ManyChat | Pro, pagamento anual (inclui 3 usuários, não 5) | 29 |
| ElevenLabs | Creator, pagamento mensal | 22 |
| Power BI | Pro, 14 por pessoa x 5, pagamento anual | 70 |
| Zapier | Professional, a partir de, pagamento anual | 19,99 |
| Retell | Só a infraestrutura de voz: 0,055 por minuto x 1.000 minutos | 55 |
| **Total** | **cerca de 2.351,88 por ano** | **195,99** |

Não desconta o que continua sendo pago: servidor, API do WhatsApp, telefonia e modelos de IA.

## O que você precisa

- **Docker Desktop** (Windows ou Mac) ou Docker no Linux, para Chatwoot, Metabase e n8n.
- **Espaço:** o VoiceStudio pede cerca de 10 GB livres no Windows 10/11 (x64). A GPU NVIDIA é opcional: funciona no processador, só que mais devagar.
- **Atenção às portas:** Chatwoot e Metabase usam a 3000. Neste guia o Metabase vai na **3001**.

## Deixe o seu agente instalar (uma de cada vez)

Abra o Claude Code, o Codex ou o agente que você usa e cole isto:

```
Quero instalar no meu computador, uma de cada vez e testando cada uma antes de continuar:
1) n8n (porta 5678), 2) Metabase (porta 3001), 3) Chatwoot (porta 3000),
4) VoiceStudio e 5) LiveKit.
Use a documentação oficial de cada projeto. Antes de cada passo me diga o que vai instalar.
Se faltar o Docker, me diga como instalar. Crie as senhas e segredos em arquivos locais,
não me peça no chat nem mostre. Não exponha nenhuma porta para a internet.
```

## 1. n8n

```
docker volume create n8n_data
docker run -d --restart unless-stopped --name n8n -p 127.0.0.1:5678:5678 -e GENERIC_TIMEZONE="America/Bogota" -e TZ="America/Bogota" -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

Abra `http://localhost:5678`. Troque o fuso horário pelo seu.

## 2. Metabase

```
docker run -d -p 127.0.0.1:3001:3000 --name metabase metabase/metabase
```

Abra `http://localhost:3001`. Ele traz um banco interno (H2): se você apagar o contêiner, perde o que fez. Para uso sério, conecte-o a um Postgres com as variáveis `MB_DB_*`.

=> [Instalar o Metabase com Docker](https://www.metabase.com/docs/latest/installation-and-operation/running-metabase-on-docker)

## 3. Chatwoot

O guia oficial é pensado para Linux; no Windows use o Docker Desktop e, no PowerShell, `curl.exe -o` no lugar de `wget -O`.

```
wget -O .env https://raw.githubusercontent.com/chatwoot/chatwoot/develop/.env.example
wget -O docker-compose.yaml https://raw.githubusercontent.com/chatwoot/chatwoot/develop/docker-compose.production.yaml
```

Edite `.env` e `docker-compose.yaml` (senhas do Postgres e do Redis, e os segredos) e depois:

```
docker compose run --rm rails bundle exec rails db:chatwoot_prepare
docker compose up -d
```

Fica em `http://localhost:3000`. Para conectar WhatsApp, Instagram e Messenger você precisa de um domínio com HTTPS e das contas da Meta.

=> [Guia Docker do Chatwoot](https://developers.chatwoot.com/self-hosted/deployment/docker)

## 4. VoiceStudio

No PowerShell (sem administrador):

```
irm https://voicestudio.sh/install.ps1 | iex
```

No Mac ou Linux: `curl -fsSL https://voicestudio.sh/install | sh`. As versões publicadas do repositório também têm instalador.

=> [VoiceStudio no GitHub](https://github.com/debpalash/VoiceStudio)

## 5. LiveKit

1. Baixe o servidor nas versões publicadas do LiveKit e teste no seu computador com `livekit-server --dev` (escuta em `127.0.0.1:7880`; as chaves de teste são só para desenvolvimento).
2. Para o primeiro agente de voz, o guia oficial usa o LiveKit Cloud: instale a CLI, faça login e crie o projeto:

```
winget install LiveKit.LiveKitCLI
lk cloud auth
lk agent init meu-agente --template agent-starter-python
cd meu-agente
lk agent dev
```

Se quiser tudo no seu servidor, você precisa das suas próprias chaves de reconhecimento de voz, modelo e voz. Ligações telefônicas reais também pagam telefonia.

=> [Servidor local](https://docs.livekit.io/home/self-hosting/local/)
=> [Primeiro agente de voz](https://docs.livekit.io/agents/start/voice-ai-quickstart/)

## Ligado 24/7 e limites

- No seu computador elas só funcionam enquanto ele está ligado. Para atender sempre, coloque-as num servidor (pago à parte), com HTTPS, senhas fortes e backups.
- Além do servidor, se paga a **API do WhatsApp**, a **telefonia** e os **modelos de IA**.
- O **n8n** pode ser usado no seu negócio, mas a licença limita revendê-lo como serviço. **Chatwoot** e **Metabase** têm recursos pagos à parte.

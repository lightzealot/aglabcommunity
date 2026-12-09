---
title: "Ray-Ban Meta + Claude Code: conecte seus óculos com o VisionClaude"
summary: "Conecte o iPhone ou os óculos Ray-Ban Meta ao Claude Code com o projeto aberto VisionClaude. Requisitos, 5 passos e permissões seguras. O PDF está em espanhol."
---

## O que é

O **VisionClaude** é um projeto de código aberto (licença MIT) que conecta a câmera e a voz do seu iPhone, ou de um óculos **Ray-Ban Meta**, à sua sessão do **Claude Code**. O Claude vê o que você vê, responde em voz alta e pode usar as ferramentas MCP e as skills que você já tem conectadas.

Repositório: [github.com/mrdulasolutions/visionclaude](https://github.com/mrdulasolutions/visionclaude) (259 estrelas em 09/12/2026, última mudança em 25/05/2026). É um projeto pequeno e não é oficial da Anthropic nem da Meta.

## Do que você precisa

| Requisito | Como conseguir |
|---|---|
| Mac com macOS 13 ou superior | Obrigatório: o app é compilado no Xcode |
| Xcode 15 ou superior | Mac App Store |
| iPhone com iOS 17 ou superior e cabo USB | Precisa ser um aparelho físico |
| Node.js 18+ | `brew install node` |
| Bun | `curl -fsSL https://bun.sh/install \| bash` |
| Claude Code | `npm install -g @anthropic-ai/claude-code` |
| Óculos Ray-Ban Meta | Opcional: dá para testar só com a câmera do iPhone |

## Passo 1. Clone e instale

```bash
git clone https://github.com/mrdulasolutions/visionclaude.git
cd visionclaude/ClaudeVision
./setup.sh
```

O instalador verifica as dependências, pede as chaves e gera o projeto do Xcode.

## Passo 2. Conecte o canal ao Claude Code

No arquivo `.mcp.json` do seu projeto, adicione (troque o caminho pelo seu):

```json
{
  "mcpServers": {
    "visionclaude": {
      "command": "bun",
      "args": ["run", "/caminho/para/visionclaude/ClaudeVision/channel/server.ts"]
    }
  }
}
```

Depois abra o Claude Code com o canal ativado:

```bash
claude --dangerously-load-development-channels "server:visionclaude"
```

A palavra `dangerously` não está ali à toa: você está carregando um canal em desenvolvimento. Leia o código antes e use em um projeto de teste.

## Passo 3. Pegue seu token

Abra `http://localhost:18790` no seu Mac. Lá aparecem o **Channel Token** e o **IP do seu Mac**. Não compartilhe o token nem mostre na tela.

## Passo 4. Conecte o iPhone

No app VisionClaude, entre em **Settings** e preencha **Host** (o IP do Mac), **Port** `18790` e **Channel Token**. Toque em **Connect** e espere o indicador verde. O iPhone e o Mac precisam se enxergar na rede.

## Passo 5. Conecte os óculos Ray-Ban Meta

1. Instale o app **Meta AI** e pareie os óculos por Bluetooth.
2. Ative o **modo desenvolvedor**: Meta AI → Settings → seus óculos → Developer Mode.
3. Reinicie os óculos.
4. Em [developers.meta.com](https://developers.meta.com), crie um app → Wearables → configuração de iOS (Team ID e Bundle ID `com.claudevision.app`) → crie uma versão e atribua a um canal de lançamento.
5. No VisionClaude: Settings → **Connect Glasses via Meta AI** e aprove.
6. Troque a fonte da câmera para **Meta Ray-Ban**.

Com os óculos o vídeo é 720p a 30 fps; com o iPhone, 1080p.

## O que você pode pedir

```
O que eu estou vendo?
```

```
Leia esta placa e traduza para o português.
```

```
Que marca e que produto é este?
```

```
Mande isto por e-mail para a minha equipe.
```

O e-mail funciona se você já tiver um MCP de e-mail conectado na sessão.

## Permissões: comece pelo mais seguro

O Claude Code pede que você aprove cada ação. Para aprovar de antemão só as respostas, adicione em `.claude/settings.local.json`:

```json
{
  "permissions": {
    "allow": [
      "mcp__visionclaude__reply",
      "mcp__visionclaude__edit_message",
      "Read(~/.claude/channels/visionclaude/**)"
    ]
  }
}
```

O repositório também mostra um modo que pula todas as permissões. Não recomendo: qualquer coisa que a câmera veja pode virar uma ação que você não revisou.

## Antes de usar na rua

- O que a câmera vê é enviado ao Claude. Não grave pessoas sem avisar nem aponte para documentos privados.
- Os óculos seguem os termos de desenvolvedor da Meta.

=> [Ver o repositório do VisionClaude](https://github.com/mrdulasolutions/visionclaude)

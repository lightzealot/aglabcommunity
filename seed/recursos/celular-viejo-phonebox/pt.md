---
title: "Seu celular velho está dormindo na gaveta há anos: coloque ele para trabalhar de graça com o PhoneBox"
summary: "Transforme um Android velho em um painel de mesa para o seu PC: temperatura e memória ao vivo, feche apps travados com um toque, avisos do Claude Code com botão Allow e relógio à noite. Guia completo para ler aqui; o PDF (em espanhol) é baixado com a sua conta grátis."
---
Seu celular velho está **dormindo na gaveta** há anos. Com o **PhoneBox** (grátis e de código aberto) ele fica conectado ao seu PC e trabalha como **vigia** (temperatura, memória e placa de vídeo ao vivo), **segurança** (fecha apps travados com um toque), **assistente** (avisa quando o Claude Code termina e deixa você tocar em **Allow** sem ir até o teclado) e **relógio** à noite.

## O que você precisa

| O quê | Detalhe |
|---|---|
| Um celular **Android 5.0 ou mais novo** | O recomendado é Android 6 ou mais novo. A bateria não precisa durar: ele fica ligado no cabo |
| Um PC com **Windows 10/11**, **Linux** ou **macOS** | É onde se instala o agente de desktop |
| Um **cabo de dados** USB (ou a mesma rede Wi-Fi) | Por USB é preciso ativar a depuração USB; por Wi-Fi, não |

O app do celular **não está em nenhuma loja**: ele só é baixado dos releases oficiais do repositório.

=> [Repositório oficial do PhoneBox](https://github.com/ersinkoc/phonebox)

## 1. Instale o agente no seu PC

**Windows:** abra o PowerShell (normal, não como administrador) e cole:

```
irm https://raw.githubusercontent.com/ersinkoc/phonebox/main/setup.ps1 | iex
```

**Linux ou macOS:** no terminal, com o seu usuário:

```
curl -fsSL https://raw.githubusercontent.com/ersinkoc/phonebox/main/setup.sh | bash
```

O instalador baixa a versão mais recente, confere o checksum SHA-256 e abre as configurações em `http://127.0.0.1:8765`. No Windows o agente ainda não é assinado, então **o SmartScreen ou o seu antivírus podem avisar**. Se quiser, leia o script antes de rodar (ele está no repositório).

## 2. Conecte o celular

**Pelo cabo (recomendado):**
1. No celular, ative **Opções do desenvolvedor → Depuração USB**.
2. Ligue no PC com um cabo de dados e aceite o aviso de autorização no celular.
3. Deixe o instalador colocar o app, ou use **Settings → General → Install the phone app**.

**Só por Wi-Fi:**
1. Instale o APK do [último release](https://github.com/ersinkoc/phonebox/releases/latest).
2. Nas configurações (`http://127.0.0.1:8765`) ative **General → Wi-Fi & Tailscale → Let the phone connect without the USB cable**, clique em **Save** e depois em **Restart to apply**.
3. Escolha **Pair a phone over Wi-Fi**, escaneie o QR code e confirme o código de verificação.

Autorize a depuração USB **só em computadores de confiança**.

## 3. Dê a ele os três trabalhos

| Trabalho | O que faz | Onde ativar |
|---|---|---|
| **Vigia** | CPU, GPU, RAM, discos, rede e ping ao vivo | Modelo **System** em **Pages** |
| **Segurança** | Lista os apps que mais gastam; você toca em um e fecha | Widget **Processes** (só fecha processos da sua sessão, nunca os críticos do Windows) |
| **Assistente** | Mostra as sessões do Claude Code e os pedidos de permissão com **Allow** e **Deny** | **Settings → General → Claude Code permission prompts → Install hook** |

Abra `http://127.0.0.1:8765`, entre em **Pages**, escolha um modelo, arraste os widgets e clique em **Save**. Com **Live preview** você vê as mudanças com dados reais. No celular, troque de página deslizando ou com as teclas de volume.

## 4. Peça ao Claude

Se você usa o Claude Code, ele pode fazer a instalação com você. Cole isto:

```
Quero transformar meu celular Android velho em um painel para o meu PC com o PhoneBox (github.com/ersinkoc/phonebox).
Leia o README e o docs/SETUP.md do repositório, me diga qual comando de instalação serve para o meu sistema
e explique o que ele faz antes de rodar. Depois me guie passo a passo para conectar o celular por USB
e ativar os avisos de permissão do Claude Code no celular.
```

## 5. O turno da noite

O PhoneBox pode **baixar o brilho e ficar como relógio** à noite, e move o painel alguns pixels a cada poucos minutos para proteger a tela. O modelo **Nightstand** traz relógio, lua e cuidado com a bateria.

## Bom saber

- **Números do repositório em 30-11-2026:** licença MIT, versão v0.10.4, 142 widgets e 30 modelos segundo o README.
- Permissões do Claude Code pelo celular: se o celular não estiver conectado ou você não responder a tempo, **o Claude pergunta no terminal como sempre**.
- Existem muitas cópias (forks) com outros números; use sempre o repositório original do **ersinkoc**.
- Existe um app experimental para iPhone, mas ele não tem versões publicadas nem os recursos do painel do Android.

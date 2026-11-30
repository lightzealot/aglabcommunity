---
title: "Dê ouvidos ao Claude: o fluxo de som dos meus reels"
summary: "O Claude edita bem, mas não ouve, por isso seus vídeos soam mal. As 3 peças que uso em cada reel: earshot para ele ouvir e medir, efeitos em cada corte e música do ElevenLabs com ducking sob a voz. Comandos, a mixagem com ffmpeg e o prompt para o Claude Code. Leia o guia completo aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
O Claude edita vídeos muito bem, mas não consegue ouvir: escolhe efeitos e música sem escutá-los, e por isso o áudio fica ruim. Este é o fluxo que uso em todos os meus reels para resolver isso. São três peças: **earshot** para o Claude ouvir, um **banco de efeitos** que coloca um som em cada corte e **música do ElevenLabs** que abaixa sozinha quando você fala.

**Antes de começar:** você precisa do Claude Code, Python 3.10 ou mais novo e ffmpeg. O earshot é grátis e de código aberto (licença MIT). A música do ElevenLabs gasta créditos da sua conta.

=> [earshot no GitHub](https://github.com/Leonxlnx/earshot)

## As 3 peças

| Peça | O que faz | Custo |
|---|---|---|
| earshot (ouvidos) | Ouve o áudio, mede (volume, picos) e diz ao Claude se um som combina ou não | Grátis |
| Banco de efeitos | 252 efeitos feitos com código; o Claude coloca um whoosh em cada corte e um impacto em cada entrada | Grátis |
| Música do ElevenLabs | Música de fundo feita com IA, mixada sob a voz com ducking | Créditos do ElevenLabs |

## Passo 1. Instale o earshot

No terminal (o nome `earshot` no PyPI é de outro projeto, por isso a instalação é pelo GitHub):

```
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install "earshot[listen,mcp] @ git+https://github.com/Leonxlnx/earshot"
earshot doctor --fetch
```

O último comando baixa os modelos para ouvir (cerca de 1,1 GB). Depois, dentro do Claude Code:

```
/plugin marketplace add Leonxlnx/earshot
/plugin install earshot@earshot
```

Com isso o Claude tem as skills do earshot e o servidor MCP dele.

## Passo 2. Faça o Claude ouvir antes de decidir

Estes são os comandos que mais uso. O Claude roda sozinho quando tem a skill:

| Comando | Para quê |
|---|---|
| `earshot measure audio.wav` | Volume (LUFS), pico e faixa |
| `earshot describe musica.mp3` | Que tipo de som ou música é e qual o clima |
| `earshot timeline reel.mp4` | O que toca em cada segundo do vídeo |
| `earshot rank "um whoosh suave" pasta/` | Escolhe o melhor som de uma pasta |

**Regra de ouro:** o Claude nunca deve dizer «está soando bem» sem uma medida do earshot por trás.

## Passo 3. Efeitos em cada corte

O banco do earshot traz 252 efeitos guardados como código (não são gravações). Você monta um kit para o seu vídeo e renderiza:

```
earshot kit init --preset crisp -o audio/kit.json
earshot kit render audio/kit.json --out audio/kit
```

Presets: `calm`, `crisp`, `minimal` e `launch`. Eu uso o `crisp`: whoosh nos cortes, impacto (land) quando algo entra, tick ao digitar e pop no que aparece. No SonidoClaude foram 75 efeitos posicionados nos seus quadros.

## Passo 4. Música do ElevenLabs com ducking

1. Gere a música no ElevenLabs Music. O prompt que usei:

```
Instrumental background bed for a tech explainer reel, 55 seconds. Dark, modern, minimal electronic with a soft pulsing sub bass, warm analog synth pad and light crisp percussion, steady 100 BPM, confident and curious mood, no vocals, no big drops, no lead melody that competes with a voice; gentle build in the last 10 seconds and a clean ending.
```

2. Faça duas versões e peça ao Claude para comparar com `earshot describe`: fique com a que não compete com a voz.
3. Mixe sob a voz com ducking (a música abaixa sozinha quando você fala). Esta é a mixagem que uso com ffmpeg:

```
ffmpeg -i voz.wav -i efectos.wav -i musica.mp3 -filter_complex "[0:a]asplit=2[v][sc];[2:a]volume=-10dB[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=2:attack=40:release=450[m];[v][1:a][m]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5[a]" -map "[a]" mezcla.wav
```

Assim a música fica em -10 dB e, quando você fala, abaixa cerca de 6 dB a mais (medido no meu reel). Se achar alta, teste com `volume=-13dB`.

## Passo 5. Confira o volume antes de entregar

```
earshot measure mezcla.wav
```

Busque cerca de **-14 LUFS** e um pico abaixo de **-1 dBFS**. Meu último reel ficou em -14,2 LUFS com pico de -1,8 dBFS.

## O prompt para o Claude Code

Cole isto no Claude Code, com seu vídeo e sua voz na pasta do projeto:

```
Tenho um vídeo e a voz dele nesta pasta. Coloque o som com o earshot:
1. Faça uma lista de cada corte, cada elemento que entra e cada texto que é digitado, com o segundo.
2. Monte um kit do earshot com o preset crisp e coloque um whoosh em cada corte, um land em cada entrada e ticks ao digitar.
3. Mixe a voz, os efeitos e a música de fundo (musica.mp3) a -10 dB com ducking por sidechain sob a voz.
4. Normalize para -14 LUFS com pico abaixo de -1 dBFS.
5. Antes de me dizer que está pronto, meça a mixagem com earshot measure e earshot timeline e me diga os números.
```

## O que você precisa saber

- Os efeitos do banco **são gerados com código**, não são gravações reais. Se precisar de gravações, procure bancos com licença e confira cada uma.
- O earshot mede e descreve, mas não substitui seus ouvidos: **escute o resultado final** antes de publicar.
- Números em 28-11-2026: o earshot tinha 5.954 estrelas no GitHub e a versão 1.0.0 saiu em 20-11-2026.

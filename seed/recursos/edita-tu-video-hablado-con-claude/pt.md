---
title: "Edite o seu vídeo falado com o Claude, palavra por palavra"
summary: "Grave-se falando e o Claude recorta você, deixa em preto e branco e anima cada palavra no segundo certo, sem abrir um editor. Prompts passo a passo; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Grave-se falando, entregue o vídeo ao Claude e sai uma peça com a sua silhueta em preto e branco, fundos que mudam e cada palavra entrando bem na hora em que você fala. Você não abre nenhum editor: o Claude escreve o vídeo como código e exporta em MP4.

> Receita testada no Windows 10 em 24 de dezembro de 2026 com um clipe de 5 segundos: transcrever levou 3 s, recortar a pessoa 55 s (sem placa de vídeo) e exportar uns 20 s.

## Como funciona

| Passo | O que acontece | Com o quê |
|---|---|---|
| 1 | Tira cada palavra com o segundo exato | faster-whisper |
| 2 | Recorta você do fundo | HyperFrames |
| 3 | Deixa você em preto e branco sem perder a transparência | FFmpeg |
| 4 | Escolhe uma cena por ideia e espera o seu ok | Claude |
| 5 | Anima cada palavra no seu segundo e exporta | HyperFrames |

O vídeo é processado no seu PC; o Claude roda na nuvem, então você precisa de internet. A única coisa paga é o seu plano do Claude com acesso ao Claude Code.

## Antes de gravar

- Um take só, boa luz e de 15 a 30 segundos.
- Roupa clara: a escura some nas cenas pretas.
- Melhor em pé ou numa cadeira sem encosto de cabeça: o recorte inclui a cadeira.
- Deixe espaço acima da cabeça; o texto vai ali.

## Passo 1. Prepare a pasta

Instale o app do Claude, entre na aba Code, escolha trabalhar no seu computador e crie uma pasta com o seu vídeo dentro, chamado `crudo.mp4`. Cole isto:

```
Prepare esta pasta para editar vídeo falado. Verifique se tenho Node.js 22 ou superior, FFmpeg, Python e Google Chrome, e me diga o que falta antes de instalar.
Crie um ambiente Python aqui mesmo e instale o faster-whisper junto com "av<19" (com o av 19 a leitura do áudio falha).
Crie um projeto vertical de 1080x1920 a 30 fps com: npx hyperframes init pieza
Termine com uma lista do que ficou funcionando. Não edite nada ainda.
```

## Passo 2. Palavras e recorte

```
Trabalhe com crudo.mp4:
1. Transcreva no idioma em que eu falo com o faster-whisper e salve palabras.json com cada palavra, seu início e seu fim. Mostre o texto para eu corrigir nomes e marcas.
2. Me recorte do fundo: npx hyperframes remove-background crudo.mp4 -o recorte.webm
3. Com o FFmpeg deixe o recorte em preto e branco, aumente um pouco o contraste e mantenha a transparência (leia o arquivo com libvpx-vp9).
4. Mostre um quadro do recorte sobre vermelho para eu revisar as bordas.
```

## Passo 3. O roteiro visual

Aqui está a diferença entre uma legenda e uma edição: cada imagem sai do que você fala.

```
Leia palabras.json e proponha uma cena por ideia, numa tabela: segundo, frase, palavra forte, fundo e imagem.
Estilo: apenas papel creme (#ECE8DD), preto e um vermelho (#C4003A). Eu sempre em preto e branco.
Alterne: papel com um círculo vermelho atrás de mim, sala preta com a palavra gigante e borrada atrás, vermelho total, e cenas sem mim com um único objeto.
A imagem tem que encenar a palavra: se eu disser "cortaram", parta o texto em dois; se eu disser "milhares", encha a tela.
Não mude nenhuma palavra do que eu falei. Não renderize até eu aprovar a tabela.
```

Precisa de fotos para as cenas sem você? Peça ao seu gerador de imagens com esta base:

```
Fotografia editorial em preto e branco, pretos profundos, grão fino, um único detalhe vermelho carmesim, sem texto nem logos, vertical 9:16. Cena: [um armário vermelho entre armários brancos]
```

## Passo 4. Anime e exporte

```
Construa a peça no HyperFrames com a tabela aprovada:
- Cada palavra entra no seu segundo exato de palabras.json: de borrada a nítida em 0,2 s.
- Palavras de apoio finas e pequenas; a palavra forte, em negrito e com o dobro do tamanho.
- Troca de cena: varredura lateral com desfoque de 0,2 s, bem no começo da frase.
- Abaixe a minha silhueta para o texto nunca cobrir o meu rosto.
- Deixe o texto fora das bordas que o Instagram e o TikTok cobrem.
- Use a minha voz original completa.
Rode npx hyperframes check, me mostre uma folha com quadros e, quando eu aprovar, exporte em MP4.
```

## Extra. O monitor com o Claude trabalhando

No reel a peça aparece dentro de um monitor, junto com o chat, o vídeo bruto e a linha do tempo. É uma montagem: uma segunda composição que recria o processo, não uma gravação de tela.

```
Faça outra composição vertical: um monitor numa mesa escura com brilho vermelho. Dentro, à esquerda as miniaturas das cenas; no centro um chat que explica cada decisão e embaixo o vídeo bruto; à direita a peça pronta; embaixo, a linha do tempo com o cursor. Tudo sincronizado com a mesma voz e inclinado em perspectiva, como a tela.
```

## Se algo falhar

- **`metadata_errors` ao transcrever:** instale a versão compatível com `pip install "av<19"`.
- **O HyperFrames pede whisper-cpp ou CMake:** você não precisa; já transcreve com o faster-whisper.
- **"GPU process isn't usable" ao exportar:** faça usar o seu Chrome. No PowerShell: `$env:HYPERFRAMES_BROWSER_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"` e exporte de novo.
- **O texto cobre o seu rosto:** peça "abaixe a minha silhueta uns 500 pixels".
- **Muitas mudanças:** mande todas numa única mensagem; você gasta menos.

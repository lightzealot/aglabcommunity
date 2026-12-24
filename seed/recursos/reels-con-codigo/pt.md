---
title: "Reels feitos com código: as ferramentas e os 6 prompts"
summary: "Como faço reels em 3D com Claude Code e raea sem gastar tokens de vídeo. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Editar está tirando todas as suas noites? Neste reel eu não usei nenhum gerador de vídeo: os personagens, o escritório e os textos são **código que o Claude Code escreveu** e que o meu computador transformou em vídeo com o **raea**. Aqui estão as ferramentas e os prompts prontos para copiar.

> Os 46 reels do vídeo são os que registrei no meu controle de produção entre 26 de novembro e 23 de dezembro de 2026. "Zero tokens de vídeo" se refere a **este** reel: o Claude gasta, sim, tokens de texto para escrever o código, e a voz vem do ElevenLabs.

## As ferramentas

| Ferramenta | O que faz | Custo |
|---|---|---|
| **Claude Code** | Escreve o roteiro, o código das cenas e revisa o resultado | Plano pago do Claude |
| **raea** | Transforma esse código em vídeo com a sua placa de vídeo | Grátis |
| **ElevenLabs** | Faz as vozes dos dois personagens | Conforme o seu plano |
| **ffmpeg** | Junta o áudio e deixa o arquivo pronto para o Instagram | Grátis |
| **Transcritor local (Whisper)** | Dá o segundo exato de cada palavra | Grátis |
| **Painel de publicação** | Agenda o reel e responde aos comentários | O meu é próprio; use a ferramenta de automação do Instagram que preferir |

=> [Ver raea no GitHub](https://github.com/shinyobjectz/raea)

=> [Guia para instalar o raea passo a passo](https://comunidad.andresgomez.store/recursos/raea-render-gpu?lang=pt)

## Como tudo se conecta

1. **Roteiro:** o Claude escreve e você aprova. É o passo que mais pesa.
2. **Voz:** é gravada primeiro, porque todo o resto se ajusta a ela.
3. **Filme:** o Claude escreve as cenas em React e o raea desenha.
4. **Revisão:** uma folha com quadros antes de renderizar tudo.
5. **Duas versões:** uma para o seu perfil e outra como reel de teste.
6. **Publicação:** você agenda e deixa pronta a resposta à palavra-chave.

## Prompt 1. Monte o seu estúdio

```
Quero montar um estúdio de reels feitos com código neste computador.
1. Veja se tenho raea, ffmpeg e Python. Para o que faltar, diga o que é e de onde vem, e peça permissão antes de instalar.
2. Crie esta estrutura para cada reel: ref/ (referência), audio/ (voz, efeitos, música), film/ (o filme em React), capa/ e guia/.
3. Crie um arquivo REGRAS.md com a minha marca: cores [suas cores], tipografia [sua fonte], conta [@suaconta] e as minhas regras fixas.
4. Toda vez que eu corrigir algo, anote em REGRAS.md para não repetir o erro.
5. No final, renderize um teste de 3 segundos e me mostre um quadro.
```

## Prompt 2. O roteiro

```
Escreva o roteiro de um reel vertical de 45 segundos sobre [tema] para [público].
- A primeira frase fala de uma dor real, não de um benefício. No máximo 12 palavras.
- É um diálogo entre dois personagens: [eu] e [meu assistente]. Frases curtas, como se fala.
- Cada número tem fonte. Se você não conseguir comprovar, não coloque.
- Feche com uma única ação: "Comente [PALAVRA]".
Me dê dois ganchos diferentes para as duas versões e, para cada fala, o que aparece na tela.
Não produza nada até eu aprovar.
```

## Prompt 3. O filme em 3D

```
Faça o filme em raea (React + TypeScript), 1080×1920 a 30 fps, com o roteiro aprovado e audio/vo.wav.
- Transcreva a voz com o tempo de cada palavra e corte as cenas nesses tempos, não no olho.
- Personagens em 3D com formas simples: cabeça, corpo e braços separados para animar. A boca abre conforme o volume da voz.
- Um lugar com luz: escritório à noite, janela com cidade, uma luz quente e uma fria, e profundidade de campo.
- Mude o plano a cada fala: geral, médio, close e três quartos.
- Cada cartão explica o que está sendo dito e se move com a voz.
Antes do vídeo completo, renderize 12 quadros em uma única folha e me mostre.
```

## Prompt 4. As legendas

```
Coloque legendas palavra por palavra no filme.
- Use o texto do roteiro e só os tempos da transcrição: assim não há erros de escrita.
- No máximo 22 caracteres por linha, letra grossa de 70 px ou mais e a palavra-chave na minha cor.
- Que não cubram o rosto, os cartões nem os botões do Instagram.
- Uma etiqueta pequena que diga quem está falando.
```

## Prompt 5. A versão de teste

```
Faça a versão B do mesmo reel para publicar como reel de teste. Ela precisa ser diferente de verdade:
1. Outro gancho falado e outra capa.
2. Alguns trechos a 1,1x e outros a 0,9x, sem mudar o tom da voz.
3. A cena espelhada, mas nunca os textos nem os logos.
4. Outra tipografia e outra cor de texto.
5. Uma aproximação de 1,15x em alguns planos.
Gere as duas a partir do mesmo arquivo com uma variável, sem duplicar o filme.
```

## Prompt 6. A revisão

```
Revise o vídeo pronto como se não tivesse sido você e me dê uma lista de falhas:
- Um quadro por segundo: há texto cortado, coberto ou com menos de 40 px?
- A palavra do final aparece gigante e parada por pelo menos 1,5 segundo?
- O personagem fala até o fim ou fica parado?
- Volume em -14 LUFS e música pelo menos 15 dB abaixo da voz.
- Cada número que aparece tem fonte?
Corrija o que falhar e diga também o que não conseguiu verificar.
```

## O que você precisa saber

- **A primeira vez é lenta.** Criar os personagens e o escritório é o que mais demora; depois você reutiliza.
- **Você precisa de uma placa de vídeo** com DirectX 12 ou Vulkan, ou de um Mac com Apple Silicon.
- **Não publique sem olhar.** Eu aprovo o roteiro e vejo cada vídeo antes de sair.
- **Os reels de teste** aparecem primeiro para pessoas que não seguem você. Se a sua conta não tiver a opção, publique só a versão A.
- **O raea muda rápido:** a versão 0.2.0 saiu em 13 de dezembro de 2026. Se algo não bater, peça ao Claude para ler a documentação instalada.

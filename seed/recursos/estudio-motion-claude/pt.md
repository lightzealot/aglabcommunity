---
title: "Seu próprio estúdio de motion graphics com o Claude: 20 repos grátis"
summary: "Os 20 repositórios grátis para criar animações com o Claude Code, qual usar em cada caso e os 3 para começar. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Um estúdio cobra **US$ 9.680** por um vídeo animado de um minuto (é a mediana de 61 cotações). Com o **Claude Code** e estes **20 repositórios grátis** você pode montar o seu próprio estúdio. Aqui estão os 20, para que serve cada um e por onde começar.

> Fontes: estrelas e licenças, API do GitHub, 25 de dezembro de 2026 (juntos somam mais de 538 mil). Preço: pesquisa da Yum Yum Videos para um explicativo de 60 segundos, com faixa de US$ 2.800 a US$ 27.000.

=> [Ver a pesquisa de preços](https://www.yumyumvideos.com/blog/how-much-does-an-explainer-video-cost/)

## Comece com três

Não instale os 20. Estes três já cobrem um vídeo completo, o seu logo e animações sob medida.

### 1. OpenMontage: o vídeo completo

Você descreve o vídeo, ele mostra o storyboard para você aprovar e monta o corte final. Você precisa de **Python 3.10 ou superior, FFmpeg e Node.js 22**.

```
git clone https://github.com/OpenMontageInc/OpenMontage.git
cd OpenMontage
make setup
```

Abra essa pasta no Claude Code e peça, por exemplo: "Faça um explicativo animado de 60 segundos sobre o meu produto". No Windows sem `make`, o README traz os comandos para PowerShell.

### 2. Text-to-Lottie: o seu logo se desenha sozinho

```
npx skills add diffusionstudio/lottie
```

Peça: "Anime o meu logo.svg: desenhe o traço e depois preencha, 2 segundos a 60 fps". Informe sempre a duração e os fps.

### 3. GSAP Skills: animações que não quebram

```
npx skills add https://github.com/greensock/gsap-skills
```

São as oficiais. O GSAP é grátis, com todos os plugins. Peça: "Use as GSAP Skills e descubra por que esta animação está travando".

## Os 20, e quando usar cada um

### Claude e suas skills

| Repo | Use para | Estrelas | Licença |
|---|---|---|---|
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | Um vídeo completo a partir de uma descrição | 90,9K | AGPL-3.0 |
| [Emil Skills](https://github.com/emilkowalski/skills) | Animações de interface com bom gosto | 68,0K | MIT |
| [GSAP Skills](https://github.com/greensock/gsap-skills) | Fazer o Claude escrever GSAP direito (oficial) | 20,4K | MIT |
| [Text-to-Lottie](https://github.com/diffusionstudio/lottie) | Animar seu logo ou um ícone em Lottie | 5,9K | MIT |
| [Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) | Regras de tempo e suavização para o Claude | 5,0K | MIT |

### Texto e 2D

| Repo | Use para | Estrelas | Licença |
|---|---|---|---|
| [Manim](https://github.com/3b1b/manim) | Explicar matemática, gráficos e diagramas | 98,1K | MIT |
| [React Bits](https://github.com/DavidHDev/react-bits) | Textos, fundos e cartões animados para web | 55,0K | própria, leia |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Vídeos explicativos escritos em código | 21,6K | MIT |
| [Paper Shaders](https://github.com/paper-design/shaders) | Fundos de degradê líquido | 4,3K | Apache-2.0 |
| [Friction](https://github.com/friction2d/friction) | Animar vetores em um app de desktop, sem código | 2,2K | GPL-3.0 |

### 3D e partículas

| Repo | Use para | Estrelas | Licença |
|---|---|---|---|
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | Cenas 3D em React | 34,6K | MIT |
| [Drei](https://github.com/pmndrs/drei) | Câmeras, luzes e materiais prontos para essas cenas | 10,3K | MIT |
| [tsParticles](https://github.com/tsparticles/tsparticles) | Confete, neve e fogos de artifício | 9,2K | MIT |
| [globe.gl](https://github.com/vasturiano/globe.gl) | Um globo 3D com rotas e dados | 3,3K | MIT |
| [three.quarks](https://github.com/Alchemist0823/three.quarks) | Explosões, fogo e magia em three.js | 1,5K | MIT |

### Edição, voz e som

| Repo | Use para | Estrelas | Licença |
|---|---|---|---|
| [LosslessCut](https://github.com/mifi/lossless-cut) | Cortar arquivos pesados sem perder qualidade | 47,5K | GPL-2.0 |
| [video-use](https://github.com/browser-use/video-use) | Deixar o Claude editar sua gravação | 32,7K | MIT |
| [Tone.js](https://github.com/Tonejs/Tone.js) | Criar música e sons com código | 15,2K | MIT |
| [Kokoro](https://github.com/hexgrad/kokoro) | Narração com um modelo aberto | 11,0K | Apache-2.0 |
| [GL Transitions](https://github.com/gl-transitions/gl-transitions) | Transições de vídeo prontas | 2,3K | própria, leia |

## Deixe o Claude escolher por você

Cole isto no Claude Code e troque a primeira linha:

```
Quero fazer este vídeo: [descreva seu vídeo em uma frase].

Estes são os repositórios que você pode usar:
https://github.com/OpenMontageInc/OpenMontage
https://github.com/emilkowalski/skills
https://github.com/greensock/gsap-skills
https://github.com/diffusionstudio/lottie
https://github.com/LottieFiles/motion-design-skill
https://github.com/3b1b/manim
https://github.com/DavidHDev/react-bits
https://github.com/motion-canvas/motion-canvas
https://github.com/paper-design/shaders
https://github.com/friction2d/friction
https://github.com/pmndrs/react-three-fiber
https://github.com/pmndrs/drei
https://github.com/tsparticles/tsparticles
https://github.com/vasturiano/globe.gl
https://github.com/Alchemist0823/three.quarks
https://github.com/mifi/lossless-cut
https://github.com/browser-use/video-use
https://github.com/Tonejs/Tone.js
https://github.com/hexgrad/kokoro
https://github.com/gl-transitions/gl-transitions

1. Diga quais eu realmente preciso para este vídeo (no máximo 3) e por quê.
2. Leia o README e a licença de cada um antes de instalar qualquer coisa e avise se algum tiver custo extra.
3. Mostre os comandos e espere o meu sim antes de executá-los.
4. Antes de animar, mostre um storyboard com as cenas e os tempos.
5. Faça primeiro um teste de 3 segundos. Se ficar bom, termine o vídeo.
```

## O que pode custar

- O **Claude Code** precisa de um plano pago do Claude ou de crédito na API.
- Os repositórios são grátis, mas os **modelos de vídeo com IA** que você conectar ao OpenMontage são cobrados à parte. As chaves são opcionais.
- **O OpenMontage é AGPL-3.0; o Friction é GPL-3.0 e o LosslessCut, GPL-2.0.** Se for modificar e distribuir esse código, confira as condições.
- **React Bits e GL Transitions** têm condições próprias: leia antes de usar em um produto.

## Se algo não funcionar

- **A instalação falha no Windows:** o README do OpenMontage recomenda `npx --yes npm install` quando aparece `ERR_INVALID_ARG_TYPE`.
- **O Claude ignora a skill:** feche e abra o Claude Code e cite a skill no seu pedido.
- **Parece modelo pronto:** peça primeiro o storyboard, informe suas cores e sua tipografia e mude uma cena por vez.

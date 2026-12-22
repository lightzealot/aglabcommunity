---
title: "Claude Opus 5.6 do zero: vídeos, sites e peças em 3D"
summary: "Qual plano você precisa, como pedir vídeos feitos com código, sites e animações, como projetar uma peça para imprimir em 3D e 10 prompts para copiar. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Você abre o Claude, escreve «faça um vídeo» e não sabe o que mais dizer? Este guia leva você da escolha do plano até ter seu primeiro vídeo, seu site e sua peça pronta para imprimir em 3D. Você não precisa saber programar.

> Dados consultados em 22 de dezembro de 2026 em anthropic.com, claude.com e support.claude.com. Planos, preços e funções podem mudar.

=> [Abrir o Claude](https://claude.ai)

## 1. Começar do zero

O **Opus 5.6** é o modelo mais capaz deste lançamento; o **Sonnet 5.6** saiu no mesmo dia e é indicado para tarefas repetitivas. Escolha de acordo com o que você quer fazer:

| Plano | Preço | O que inclui |
|---|---|---|
| Free | US$ 0 | Sonnet 5.6. Não inclui Opus nem 3D Builds. |
| Pro | US$ 20 por mês (US$ 17 no plano anual) | Opus 5.6, Sonnet 5.6 e 3D Builds (beta). |
| Max | US$ 100 por mês | O mesmo, com 5 vezes o uso do Pro. |

Os preços não incluem impostos. Se você só quer testar, comece grátis com o Sonnet 5.6: os prompts de vídeo e site deste guia também servem para ele, embora o resultado possa ser mais simples.

**Seus primeiros 5 minutos**

1. Entre em claude.ai e crie sua conta.
2. Abra um chat novo e escolha o modelo no seletor: Opus 5.6 se você tem plano pago, Sonnet 5.6 se não tem.
3. Em **Settings > Capabilities**, ative a execução de código e criação de arquivos (**Cloud code execution and file creation**). Você precisa dela para as peças em 3D.
4. Cole um dos prompts do capítulo 6 e troque o que está entre colchetes.
5. Veja o resultado e peça **uma mudança por vez**.

**A fórmula para pedir bem:** o que você quer + para quem + medidas ou duração + estilo + como o Claude vai saber que ficou bom.

### Promoção de fim de ano (acaba logo)

- **O uso conta pela metade:** no Pro, Max, Ultra, Team e Enterprise por assentos, o que você gasta conta metade até **3 de janeiro de 2027 às 21h, horário de Brasília**. As contas pessoais precisam ter sido criadas antes de 21 de dezembro.
- **Uma renovação de limites:** a maioria dos planos pagos que já estavam ativos antes de 21 de dezembro recebeu. Use em **Settings > Usage** até **24 de dezembro às 23h59, horário do Pacífico** (4h59 do dia 25 em Brasília).

## 2. Vídeos com código

O Opus 5.6 **não é um gerador de vídeo**: ele escreve um programa que desenha cada quadro. Por isso você pode corrigir uma cor, uma velocidade ou um texto sem recomeçar.

1. **Comece curto:** uma única cena de 5 a 10 segundos.
2. **Descreva a física:** «a calda é grossa, cai devagar e se acumula antes de se espalhar».
3. **Descreva a câmera e a luz:** «câmera parada, bem perto, luz quente por trás».
4. **Peça uma revisão:** «olhe vários quadros e corrija o que não parecer real antes de me entregar».
5. **Peça o arquivo:** MP4 vertical de 1080×1920. Se o seu chat não conseguir exportar, peça a animação em uma página HTML e grave a tela, ou faça com o Claude Code no seu computador.

Uma simulação realista pode demorar e gastar bastante do seu limite. Faça primeiro uma versão em baixa qualidade e aumente a qualidade quando gostar.

=> [Mais detalhes: como fazer vídeos animados com o Claude](https://comunidad.andresgomez.store/recursos/videos-animados-claude?lang=pt)

## 3. Design e animações

O erro comum é pedir «um site bonito» e aceitar a primeira versão. Faça isto:

1. **Peça cinco direções diferentes** na mesma página, com um botão para alternar entre elas.
2. **Dê conteúdo real:** nome, produtos, preços, horário e fotos.
3. **Escolha uma e misture:** «fique com a 3, mas use a letra da 1».
4. **Peça as animações à parte:** o que se move, quando e quanto dura.
5. **Confira no celular** antes de publicar.

=> [Mais detalhes: melhore seus sites com o Claude](https://comunidad.andresgomez.store/recursos/diseno-mejora-webs-claude?lang=pt)

## 4. Impressão 3D

O **3D Builds** está em beta para Pro, Max e Ultra. Funciona melhor na web ou no app para computador, e os botões estão em inglês.

1. Ative **Cloud code execution and file creation** em **Settings > Capabilities**.
2. Em um chat, escreva «Use o 3D Builds para projetar…» e descreva o objeto. Você também pode anexar uma **foto ou um esboço**.
3. Dê as **medidas principais** em milímetros e diga como vai fabricar.
4. Corrija no chat ou com **Change**. Com **Measure** você confere medidas e com **Explode** vê as peças separadas.
5. Peça um **teste de esforço**: ele estima onde a peça poderia dobrar ou quebrar.
6. Baixe em **Share > Export**.

| Formato | Para que serve |
|---|---|
| STL | Só a forma. Quase todo programa de impressão abre. |
| 3MF | Guarda também cores e ajustes de impressão. |
| STEP | Para continuar editando em um programa CAD. |

**Tenha em conta:** o teste de esforço é uma estimativa, avalia uma peça por vez e não substitui um teste real. Se o objeto sustenta peso ou pode machucar alguém, peça a revisão de uma pessoa qualificada. Cada projeto gasta mais limite que um chat normal.

=> [Guia oficial do 3D Builds](https://support.claude.com/en/articles/19151300)

## 5. Exemplos

Estes foram publicados pela Anthropic. Use para saber até onde você pode pedir:

| Exemplo | Como foi feito | O que você pode copiar |
|---|---|---|
| Anúncio de panquecas com calda | Programou do zero o simulador do líquido e da luz | Uma única cena, bem perto |
| Floresta que chega aos átomos | Tudo com código, com uma escala na tela | Uma viagem contínua, sem cortes |
| Balão, leite, fósforo e pipoca | Simulações e programas de 3D | A câmera lenta |
| Ponte no Blender | Só com mouse e teclado, sem código | Deixar que ele use um programa por você |
| Padaria | Cinco designs para comparar | Pedir opções antes de escolher |
| Unicórnio que anda | 3D Builds, feito com **Fable 5.2** | Um mecanismo sem motores |

## 6. Prompts para copiar

São prompts meus, inspirados nesses exemplos: a Anthropic não publicou os que usou para os vídeos, a ponte e a padaria. Troque o que está entre [colchetes]. O resultado varia a cada tentativa.

**1. Anúncio com líquido**

```
Crie um anúncio vertical de 8 segundos (1080×1920, 30 fps) de [mel caindo sobre uma torrada]. Faça só com código: programe a simulação do líquido e a luz, sem usar fotos nem vídeos. O líquido é grosso, cai devagar e se acumula antes de se espalhar. Câmera parada, bem perto, luz quente por trás. Primeiro me mostre 3 quadros em baixa qualidade. Quando eu aprovar, faça o vídeo completo, revise vários quadros e corrija o que não parecer real.
```

**2. Viagem sem cortes**

```
Faça uma animação de 15 segundos, sem cortes, que comece em [uma cidade vista do alto] e se aproxime até [um grão de café]. Mostre ao lado uma escala que mude de quilômetros para milímetros. Cada nível deve se conectar com o seguinte. Faça com código e me entregue uma página HTML que eu possa abrir e gravar.
```

**3. Câmera lenta**

```
Simule em câmera lenta [um balão de água estourando]. Dura 6 segundos. Primeiro me explique em 3 linhas quais forças você vai simular. Depois faça uma versão rápida em baixa qualidade e espere minha aprovação antes de fazer a final.
```

**4. Texto animado para redes**

```
Crie uma animação vertical de 10 segundos com esta frase: «[sua frase]». As palavras entram uma por uma, no ritmo de uma voz calma. Cores: [rosa, amarelo e preto]. Letra grossa que dê para ler no celular. Deixe livres os 20% de baixo para os botões do Instagram.
```

**5. Site com cinco designs**

```
Crie a página da [minha padaria]. Conteúdo: [produtos, preços, horário, endereço]. Faça cinco direções visuais bem diferentes entre si, em uma única página, com um botão para alternar entre elas. Nenhuma deve parecer um modelo pronto. Devem funcionar no celular. No final, diga em uma linha para qual cliente cada uma serve.
```

**6. Animações de botões**

```
Pegue esta página [cole o código ou anexe o arquivo] e anime só estes três elementos: [botão de compra, menu e cartões]. Cada animação dura menos de 300 milissegundos e ajuda a entender o que aconteceu. Respeite quem ativou «reduzir movimento». Não mude os textos.
```

**7. Peça a partir de uma foto**

```
Use o 3D Builds para projetar [um suporte para meus fones] a partir da foto anexada. Medidas: [largura, altura e profundidade em milímetros]. Vou imprimir em PLA em uma impressora caseira de [220×220×250 mm]. Evite suportes de impressão se puder. Pergunte qualquer medida que faltar antes de começar.
```

**8. Teste de esforço**

```
Faça um teste de esforço desta peça com [2 kg] apoiados em [ponta do gancho]. Diga onde ela poderia dobrar ou quebrar, reforce essa área sem mudar o design e compare o antes e o depois. Deixe claro o que o teste não está medindo.
```

**9. Brinquedo com mecanismo**

```
Use o 3D Builds para projetar [um dragão com rodas] que mova [as asas] quando eu empurrar. Sem motores nem pilhas, com as engrenagens à vista. Deve dar para imprimir em casa. Me dê a lista de peças e os passos de montagem.
```

**10. Transforme sua ideia em um bom prompt**

```
Quero fazer isto com o Claude: [sua ideia em uma frase]. Faça até 5 perguntas, uma por uma, sobre o público, o estilo, as medidas ou a duração e o formato final. Com minhas respostas, escreva um prompt completo e me diga qual parte é a mais difícil.
```

## Se algo não der certo

- **Parece genérico:** dê uma referência concreta e três coisas que você não quer.
- **O limite acaba:** peça versões curtas em baixa qualidade e use o Sonnet 5.6 para textos e mudanças pequenas.
- **O 3D Builds não aparece:** confira se o seu plano é Pro, Max ou Ultra e se a criação de arquivos está ativada.
- **A peça não encaixa:** imprima primeiro um teste pequeno do encaixe e ajuste a folga.

> Fontes: anthropic.com/claude-opus-5-6-and-sonnet-5-6, claude.com/pricing, claude.com/resources/articles/claude-3d-builds, support.claude.com (artigos 19151300 e 19096155).

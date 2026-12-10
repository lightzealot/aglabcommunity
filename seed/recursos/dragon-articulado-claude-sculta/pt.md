---
title: "Imprima um dragão articulado em 3D com o Claude, mesmo sem saber modelar"
summary: "Peça um dragão articulado ao Claude Code em linguagem normal e o Sculta, um motor 3D gratuito e de código aberto, o constrói. Prompt, passos e arquivos 3mf e fonte. Guia completo para ler aqui; o PDF (em espanhol) se baixa com sua conta gratuita."
---
Quer imprimir algo em 3D e não sabe modelar? Com o **Claude Code** e o **Sculta**, um motor 3D gratuito e de código aberto feito para agentes de IA, você pede o objeto em linguagem normal e recebe o arquivo para a sua impressora. Este é o dragão articulado do reel, com o prompt, os passos e os arquivos.

## O que você leva

- O prompt para pedir o dragão.
- `dragon.3mf`: o modelo exportado pelo Sculta, pronto para abrir no seu fatiador.
- `dragon.sculta`: o código do modelo, para você mudar medidas ou peças.
- O guia em PDF (em espanhol).

## O que você precisa

- **Claude Code** (Codex, Cursor ou Antigravity também servem).
- **Node.js 18 ou superior**.
- Uma impressora 3D (ou um serviço de impressão) e o fatiador dela.

## Passo 1. Conecte o Sculta ao Claude

Abra o Claude Code na pasta onde quer guardar seus modelos e cole:

```
Run `curl -fsSL https://raw.githubusercontent.com/wrong-nebula/sculta/main/docs/agent-setup.md`, read all of it, and set up Sculta for me.
```

=> [Repositório oficial do Sculta no GitHub](https://github.com/wrong-nebula/sculta)

## Passo 2. Peça o dragão

```
Com o Sculta, faça um dragão articulado para imprimir em 3D, em uma única impressão que já sai montada (print-in-place):
- cabeça com chifres e olhos, 7 segmentos de corpo e uma cauda pontuda
- asas planas em dois dos segmentos
- juntas de pino dentro de um anel, com 0,4 mm de folga entre as peças
- comprimento total de uns 16 cm, base plana apoiada na mesa
Avalie em modo estrito, meça a folga com clearance() entre cada par de segmentos e corrija o que encostar.
Quando todas as peças estiverem fechadas (estanques) e separadas, exporte dragon.3mf e mostre as vistas.
```

## Passo 3. Confira antes de imprimir

| O que conferir | No modelo do reel |
|---|---|
| Peças | 8 peças separadas (cabeça e 7 segmentos) |
| Malhas fechadas | As 8 saem estanques |
| Folga nas juntas | 0,398 mm em cada uma |
| Tamanho | Uns 16 cm de comprimento, 7 cm de largura com as asas |

Se o Claude entregar peças grudadas ou abertas, peça para corrigir e medir de novo. No meu teste o modelo precisou de uns ajustes.

## Passo 4. Imprima

1. Abra `dragon.3mf` no seu fatiador.
2. Imprima **deitado**, como vem, sem mudar a escala por partes.
3. Faça antes um teste pequeno de dois ou três segmentos: a folga ideal muda conforme a impressora e o filamento.
4. Ao tirar da mesa, dobre cada junta com cuidado para soltá-la.

## Mude o dragão

```
Abra dragon.sculta e faça o dragão com 10 segmentos e asas maiores. Mantenha 0,4 mm de folga e exporte o 3mf de novo.
```

## Limites

- O Sculta **não envia** nada para a impressora: entrega o arquivo e você fatia e imprime.
- Não imprimi este dragão fisicamente: a folga e as malhas foram conferidas no software.
- Uma peça complexa pode precisar de várias tentativas.
- O projeto é muito novo (publicado em 02-12-2026) e antes se chamava **Forma**. Tinha 17.181 estrelas em 10-12-2026.

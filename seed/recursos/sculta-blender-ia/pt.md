---
title: "Sculta: um Blender grátis de 1,7 MB para a sua IA, instalado em um minuto"
summary: "O Sculta (antes Forma) é um motor 3D grátis e de código aberto feito para agentes de IA: ~1,7 MB em vez dos 953 MB do Blender e 77× mais rápido. A linha de instalação para o Claude Code, os 3 passos, números reais e os limites. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
Sua IA trava quando você pede um modelo 3D com o Blender: um programa de **953 MB**, scripts frágeis e resultados que não fecham. O **Sculta** (antes se chamava **Forma**) é um motor 3D grátis e de código aberto feito só para agentes de IA: pesa **cerca de 1,7 MB**, o Claude o controla pelo Claude Code e entrega o modelo pronto. Aqui estão a linha de instalação, os 3 passos e o que ele faz e não faz.

## O que é o Sculta

| | Blender (sem interface) | Sculta |
|---|---|---|
| Tamanho | 953 MB | ~1,7 MB nativo (~0,8 MB em WASM) |
| Avaliar + exportar um GLB | 1.306,8 ms | 15,3 ms (~77× a 89× mais rápido) |
| Testes aprovados (12 modelos) | 79,1 % | 95,5 % – 100 % |
| Memória | 223 MB | ~6 – 14 MB |
| Preço | Grátis | Grátis (licença GPL-3.0) |

Números do README oficial, medidos pelo autor (consultado em 08-12-2026).

Com o **Claude Haiku**, o modelo mais barato do Claude, a primeira versão do Sculta passava em **3 de 6** testes 3D; depois das correções da v0.2 passa em **6 de 6**.

=> [Repositório oficial do Sculta no GitHub](https://github.com/wrong-nebula/sculta)

## O que você precisa

- **Claude Code** (Codex, Cursor ou Antigravity também servem).
- **Node.js 18 ou superior** se escolher a instalação sem compilar (a mais rápida).

## Passo 1. Abra o Claude Code

Abra o terminal na pasta onde quer guardar seus modelos e digite:

```
claude
```

## Passo 2. Cole a linha de instalação

Copie isto exatamente no Claude Code. O Claude baixa o guia oficial de instalação, faz 4 perguntas (modo de instalação, MCP ou terminal, qual cliente configurar e se você usa milímetros ou metros) e deixa tudo pronto:

```
Run `curl -fsSL https://raw.githubusercontent.com/wrong-nebula/sculta/main/docs/agent-setup.md`, read all of it, and set up Sculta for me.
```

Se preferir fazer à mão, adicione este servidor MCP ao seu cliente:

```
{
  "mcpServers": {
    "sculta": {
      "command": "npx",
      "args": ["-y", "-p", "sculta-3d", "sculta-mcp"]
    }
  }
}
```

## Passo 3. Peça qualquer modelo 3D

Escreva em linguagem normal. Por exemplo:

```
Com o Sculta, faça uma caneca de café de 9 cm de altura com alça, confira que seja um sólido fechado e exporte para caneca.glb e caneca.stl. Mostre a prévia.
```

O Claude escreve o modelo, revisa sozinho (o Sculta confere que a malha esteja fechada e sem erros) e entrega o arquivo. Formatos de saída: **.glb, .stl, .obj, .3mf, .step, .svg e .png**.

## Ideias para testar

- Peças para impressão 3D: suportes, tampas, organizadores com medidas exatas em milímetros.
- Objetos para um site ou um jogo em .glb.
- Desenhos técnicos cotados de uma peça em .svg.

## Limites

- O Sculta **só modela**: não tem editor visual nem faz rigging ou animação (o autor tem outros motores separados para isso).
- Os números de velocidade e acertos são testes do próprio autor.
- O projeto mudou de nome há pouco: se você procurar «Forma», hoje ele aparece como **Sculta** (pacote npm `sculta-3d`).

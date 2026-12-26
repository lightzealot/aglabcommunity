---
title: "3 editores de vídeo grátis para parar de editar às cegas com o Claude"
summary: "Como conectar OpenChatCut, OpenFilm e HyperFrames ao Claude Code para ver cada corte antes de exportar e ajustar à mão. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Você muda uma legenda e precisa esperar o vídeo inteiro de novo. E, enquanto isso, normalmente não vê nem um corte. A solução não é largar o Claude: é dar a ele um **editor com linha do tempo**, onde você vê o que ele faz e corrige à mão.

> Fonte: README oficial de cada projeto no GitHub, consultado em 25 de dezembro de 2026. Estrelas, versões e planos podem mudar.

## Qual é o melhor para você

| Editor | Use para | Licença | Estrelas |
|---|---|---|---|
| **OpenChatCut** | Vídeos falados e entrevistas: pausas, repetições e legendas. | AGPL-3.0 | Mais de 3.800 |
| **OpenFilm** | Vídeos feitos do zero com o Claude, vistos ao vivo. | MIT | Mais de 11.300 |
| **HyperFrames** | Motion graphics, títulos e gráficos animados. | Apache 2.0 | Mais de 113.000 |

**Não sabe qual escolher?** Se você se grava falando, comece pelo OpenChatCut. Se não tem gravação, pelo OpenFilm. Se quer animações, pelo HyperFrames.

## Antes de começar

- **Claude Code** instalado e com a sua sessão aberta.
- **Node.js 24**: serve para os três. (O OpenFilm pede 22.2 ou superior e o HyperFrames, 22.19 ou superior.)
- **FFmpeg**, necessário para o OpenFilm e o HyperFrames quando você os usa pelo Claude Code.

Se você não sabe o que tem instalado, cole isto no Claude Code:

```
Verifique se tenho o Node.js 24 e o FFmpeg instalados neste computador.
Diga qual versão tenho de cada um. Se faltar algo, explique como
instalar e peça minha permissão antes de fazer isso.
```

## 1. OpenChatCut: corte vídeos falados

É um editor de código aberto com faixas reais. Ele transcreve o seu vídeo, remove pausas e erros a partir do texto e coloca legendas que evitam cobrir a pessoa. Toda mudança pode ser desfeita.

**Passo 1. Instale.** Baixe o app para Windows, Mac ou Linux:

=> [Baixar o OpenChatCut](https://github.com/0xsline/OpenChatCut/releases/latest)

São versões iniciais. A de Mac ainda não é assinada, então o sistema pode pedir que você a autorize na primeira vez.

**Passo 2. Ensine ao Claude.** No seu terminal:

```
npx skills add 0xsline/OpenChatCut
```

Depois abra o OpenChatCut, entre em **Settings → MCP** e deixe essa página à vista: ali estão o endereço e o token de conexão. No Claude Code, escreva `Set up OpenChatCut` e ele guia você. Se preferir fazer à mão, rode este comando trocando `<TOKEN>` pelo seu:

```
claude mcp add --transport http -H "Authorization: Bearer <TOKEN>" openchatcut http://localhost:5199/api/external-mcp/mcp
```

**Passo 3. Edite.** Abra o OpenChatCut, crie um projeto, importe o seu vídeo e deixe-o aberto. Depois cole isto no Claude Code:

```
Abra uma sessão de edição no OpenChatCut com aprovação manual.
Leia o projeto que está aberto e prepare um rascunho:
1. Remova as pausas longas e as frases repetidas. Mantenha a última tomada.
2. Coloque legendas curtas que não cubram o meu rosto.
3. Não mude mais nada.
Envie o rascunho para revisão e espere que eu aprove no OpenChatCut
antes de me dizer que está pronto.
```

**Passo 4. Você decide.** Revise a proposta dentro do OpenChatCut e aprove ou rejeite. Se um corte ficou ruim, arraste o clipe. A exportação é feita por você no editor: o Claude não pode exportar nessas sessões.

A transcrição e os recursos de IA dentro do editor precisam que você configure o serviço deles. A linha do tempo e a edição manual funcionam sem isso.

## 2. OpenFilm: veja o vídeo sendo montado

Você e o Claude trabalham no mesmo filme: você vê cada mudança quando ela acontece, e o Claude também vê o que você move à mão. Dá para apontar um clipe, um momento ou uma legenda e pedir a mudança ali.

**Opção fácil: o app.** Está disponível para Mac e Windows, traz o próprio agente e também funciona com o Claude Code.

=> [Baixar o OpenFilm](https://openfilm.dev)

**Opção Claude Code.** Adicione a skill pelo terminal:

```
npx skills add openfilm/openfilm
```

Ou instale como plugin, escrevendo isto dentro do Claude Code:

```
/plugin marketplace add openfilm/openfilm
/plugin install openfilm
```

E peça o vídeo:

```
Use o OpenFilm para fazer um vídeo vertical de 20 segundos sobre [SEU TEMA].
Com música, textos grandes e um final que diga [SUA CHAMADA PARA AÇÃO].
Abra no editor para eu assistir enquanto você monta.
Avise quando a primeira versão estiver pronta e não exporte até eu dizer.
```

**Para corrigir à mão:** abra o editor **Edit**, onde você corta, divide e move clipes, ou muda textos, cores e tamanhos. As suas mudanças ficam salvas à parte do código, então continuam lá mesmo que o Claude reescreva a cena. Também dá para levar a linha do tempo ao Premiere Pro, DaVinci Resolve ou Final Cut Pro.

## 3. HyperFrames: motion graphics que você pode retocar

É da HeyGen e transforma HTML em vídeo. Como o Claude já sabe escrever HTML, funciona muito bem. O que você corta, divide ou move fica nos mesmos arquivos com que o Claude trabalha.

**Passo 1. Dê as skills ao Claude.** No seu terminal (na lista, escolha **Core Skills**):

```
npx skills add heygen-com/hyperframes
```

**Passo 2. Peça o seu vídeo:**

```
Usando /hyperframes, crie uma animação vertical de 10 segundos para
apresentar [SEU PRODUTO OU TEMA], com um título que entra suave,
um dado em destaque e música de fundo discreta.
Abra a prévia e espere a minha revisão antes de renderizar.
```

**Passo 3. Veja e retoque.** Na pasta do projeto:

```
npx hyperframes preview
npx hyperframes render
```

O primeiro abre a prévia com linha do tempo no navegador. O segundo cria o MP4: rode só quando você já gostar do resultado.

**Não quer usar o terminal?** O HyperFrames Studio tem plano grátis, no navegador ou como app para Mac, Windows e Linux, e o app aceita o seu Claude Code.

=> [Ver o HyperFrames no GitHub](https://github.com/heygen-com/hyperframes)

## Seu primeiro vídeo, passo a passo

1. Escolha **um só editor** da tabela. Não instale os três no mesmo dia.
2. Teste com um vídeo curto, de 30 a 60 segundos.
3. Peça **uma coisa por vez**: primeiro cortes, depois legendas, por último música.
4. Olhe a linha do tempo depois de cada mudança.
5. Ajuste à mão o que for pequeno: mover um clipe é mais rápido do que explicar.
6. Exporte uma única vez, quando tudo estiver aprovado.

## Se algo der errado

- **O Claude não encontra o OpenChatCut:** verifique se o app está aberto, com o seu projeto na tela. O token muda toda vez que você reinicia o OpenChatCut: copie o novo em **Settings → MCP** e conecte de novo. Confira ali também o endereço, porque a porta pode mudar.
- **Não compartilhe esse token** nem o mostre na tela se estiver gravando.
- **O Claude não usa a skill recém-instalada:** feche o Claude Code e abra de novo.
- **Erro de versão do Node:** rode `node -v`. Para usar o OpenChatCut a partir do código, precisa ser a 24.
- **O FFmpeg não aparece:** instale e abra um terminal novo.
- **Uma mudança deu errado:** desfaça no editor antes de pedir outra.

## O que é grátis e o que não é

Os três projetos são de código aberto e você pode usá-los sem pagar. O que pode custar é a IA: o Claude Code usa o seu plano ou a sua chave da Anthropic, e gerar imagens, vozes ou vídeos depende do serviço que você conectar. O HyperFrames Studio também oferece um plano Pro opcional.

**Comece hoje com um.** Quando você vir o primeiro corte na linha do tempo antes de exportar, não vai querer voltar a editar às cegas.

---
title: "Reels feitos com código: ferramentas, 6 prompts e como conectar o Instagram"
summary: "Como faço reels em 3D com Claude Code e raea sem gastar créditos de vídeo, como conectar o seu Instagram e como analisar os seus próprios reels. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Editar está tirando todas as suas noites? Nestes reels eu não usei nenhum gerador de vídeo: os personagens, os lugares e os textos são **código que o Claude Code escreveu** e que o meu computador transformou em vídeo com o **raea**. Aqui estão as ferramentas e os prompts prontos para copiar.

> **De onde vêm os números.** Reel do escritório: os 46 reels são os que registrei entre 26 de novembro e 23 de dezembro de 2026. Reel da academia: em 26 de dezembro de 2026 eu tinha 27 reels agendados, e o de Natal chegou a 76.510 visualizações em cerca de 16 horas e meia. "Zero tokens" e "nem um crédito de vídeo" se referem a **estes dois** reels: o Claude gasta, sim, tokens de texto para escrever o código, e a voz vem do ElevenLabs.

## As ferramentas

| Ferramenta | O que faz | Custo |
|---|---|---|
| **Claude Code** | Escreve o roteiro, o código das cenas e revisa o resultado | Plano pago do Claude |
| **raea** | Transforma esse código em vídeo com a sua placa de vídeo | Grátis |
| **ElevenLabs** | Faz as vozes dos dois personagens | Conforme o seu plano |
| **ffmpeg** | Junta o áudio e deixa o arquivo pronto para o Instagram | Grátis |
| **Transcritor local (Whisper)** | Dá o segundo exato de cada palavra | Grátis |
| **Painel de publicação** | Agenda o reel e responde aos comentários | O meu é próprio; abaixo explico como conectar o Zernio, com 2 contas grátis |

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

## Conecte o seu Instagram ao Claude

Assim o Claude pode ler os seus números e, se você aprovar, agendar os seus reels. Eu publico com um painel próprio e uso o **Zernio** para ler as métricas. O Zernio é o caminho que você pode copiar sem programar nada.

1. Mude o seu Instagram para uma conta **profissional** (de criador ou de empresa). Com uma conta pessoal não funciona.
2. Crie a sua conta no Zernio e conecte o seu Instagram ali. As 2 primeiras contas são grátis (preço visto em 26 de dezembro de 2026).
3. Abra o terminal e cole este comando:

```
claude mcp add --transport http zernio https://mcp.zernio.com/v2/mcp
```

4. Abra o Claude Code, digite `/mcp`, escolha **zernio** e aprove o acesso no navegador. Você não precisa colar nenhuma chave.
5. Cole este prompt para conferir se tudo ficou certo:

```
Use o conector do Instagram que acabei de instalar. Nesta primeira sessão você só vai ler: não publique, não responda e não apague nada.
1. Diga qual conta ficou conectada e confirme que é [@suaconta].
2. Mostre os meus últimos 5 reels com data, visualizações, curtidas, comentários, salvamentos e compartilhamentos.
3. Faça uma lista do que você pode fazer com este conector e do que não pode.
4. Escreva estas regras em REGRAS.md:
   - Antes de publicar, agendar ou responder, mostre o vídeo, o texto, a data e a hora, e espere o meu sim.
   - Um sim vale para uma única publicação.
   - Nunca escreva as minhas senhas ou chaves em um arquivo nem no chat.
   - Se faltar um dado, diga. Não invente.
```

Para responder comentários com uma mensagem automática, o Zernio tem uma função chamada **Comments to DM**: você escolhe a palavra e a mensagem que a pessoa recebe ao comentar.

=> [Criar conta no Zernio](https://zernio.com/signup)

=> [Documentação oficial do conector](https://docs.zernio.com/mcp)

## Analise os seus próprios reels

Este é o passo que decide como o próximo vídeo abre. Com o conector pronto, cole isto:

```
Analise os meus últimos 15 reels do Instagram com mais de 24 horas no ar.
1. Faça uma tabela com data, primeira frase, duração, visualizações, tempo médio assistido, salvamentos e compartilhamentos. Marque quais são reels de teste e compare-os à parte. Se faltar um dado, escreva "sem dado".
2. Ordene por visualizações e pegue os 3 primeiros.
3. Diga o que esses 3 têm em comum que os outros não têm: como abrem, do que falam, quanto duram e o que aparece no primeiro segundo.
4. Diga o que se repete nos 5 últimos.
5. São 15 vídeos, não uma prova: escreva cada padrão como hipótese e diga qual dado a apoia.
6. Termine com três listas curtas: o que repito, o que paro de fazer e o que testo no próximo reel.
Salve tudo em analise.md com a data de hoje e leia antes de escrever o meu próximo roteiro.
```

**O que saiu na minha conta em 26 de dezembro de 2026:** os três reels mais vistos tinham 76.510, 10.491 e 6.736 visualizações, e os três abriam com um incômodo do dia a dia: vídeos que você não encontra, cinco aplicativos toda manhã, horas perdidas. Por isso o reel da academia começa com um celular que não para de vibrar. É uma pista de 15 vídeos, não uma regra: a próxima análise pode mudá-la.

## O que você precisa saber

- **A primeira vez é lenta.** Criar os personagens e os lugares é o que mais demora; depois você reutiliza.
- **Você precisa de uma placa de vídeo** com DirectX 12 ou Vulkan, ou de um Mac com Apple Silicon.
- **Não publique sem olhar.** Eu aprovo o roteiro e vejo cada vídeo antes de sair.
- **Os reels de teste** aparecem primeiro para pessoas que não seguem você. Se a sua conta não tiver a opção, publique só a versão A.
- **O raea muda rápido:** a versão 0.2.0 saiu em 13 de dezembro de 2026. Se algo não bater, peça ao Claude para ler a documentação instalada.

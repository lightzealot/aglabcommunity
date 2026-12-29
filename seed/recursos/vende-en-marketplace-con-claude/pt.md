---
title: "Venda no Marketplace com o Claude: anúncio, preço, fotos e respostas"
summary: "Como instalar 13 skills grátis para vender no Facebook Marketplace com o Claude, com prompts prontos e os cuidados necessários. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Você anuncia algo no Marketplace e só recebe ofertas ridículas? Com **13 skills grátis**, o Claude escreve o anúncio, verifica por quanto itens parecidos foram vendidos, melhora suas fotos e **prepara a resposta para cada comprador**. Você aprova antes de qualquer envio.

> Fonte: README e arquivos do repositório marketplace-skill (licença MIT), revisados em 29 de dezembro de 2026. Planos e botões podem mudar. Os preços e chats do vídeo são um exemplo.

=> [Ver o repositório](https://github.com/maverickmaltin/marketplace-skill/tree/353e5d8fdd5c59de553c0333f0cb1b3e7feefca3)

## O que você precisa

- **Plano pago do Claude** (Pro ou superior): a aba Code não está no plano grátis.
- O **app de desktop do Claude** e **Python 3**.
- **Google Chrome** com a extensão **Claude in Chrome**, só se quiser que ele leia preços e mensagens.
- **Higgsfield é opcional:** as fotos de estúdio gastam créditos da sua conta e a skill pergunta antes.

## 1. Instale

Abra o app do Claude, entre em **Code**, deixe **Local** selecionado e escolha uma pasta. Cole isto:

```
Instale as skills desta versão exata:
https://github.com/maverickmaltin/marketplace-skill/tree/353e5d8fdd5c59de553c0333f0cb1b3e7feefca3
1. Copie as 13 pastas de skills/ para ~/.claude/skills/
2. Não use a branch main: quero esta versão revisada.
3. Deixe o autopilot desligado.
4. Mostre a lista das 13 skills instaladas.
```

Depois abra um **chat novo** no Code. Se nada aparecer ao digitar `/mp-`, use `/reload-skills`.

## 2. Crie o anúncio

Arraste as fotos e cole isto (troque o que está entre colchetes):

```
Venda isto. Estou em [sua cidade] e o preço é em [sua moeda].
Escreva título, categoria, estado e uma descrição honesta.
Se algo não aparecer nas fotos, pergunte: não invente.
```

## 3. Defina o preço

`/mp-price` busca vendas reais principalmente no **eBay e no Mercari**, voltados aos Estados Unidos. No Brasil e em outros países, use como referência e compare com anúncios da sua cidade:

```
/mp-price
Descubra por quanto este item foi vendido e compare com anúncios parecidos em [sua cidade].
Separe preços reais de venda de preços pedidos e me dê três: anúncio, ideal e mínimo.
```

## 4. Melhore as fotos

`/mp-photos` usa o **Higgsfield**. Não quer gastar créditos? Envie sua foto ao ChatGPT ou Gemini com este prompt:

```
Transforme esta foto em uma foto de produto: fundo cinza-claro liso e luz suave.
Não mude o item: mantenha cor, forma, marcas de uso, riscos e defeitos.
```

Não esconda danos: a foto deve mostrar o que o comprador vai receber.

## 5. Negocie sem dar de graça

**Leia antes:** os [termos da Meta](https://www.facebook.com/terms/) proíbem acessar ou coletar dados por meios automatizados sem permissão. Se você deixar o Claude ler sua caixa pelo Chrome, **sua conta corre um risco**, mesmo aprovando cada resposta.

**Caminho mais seguro:** copie as mensagens e cole você mesmo.

```
/negotiator
Não abra o Facebook. Vou colar as mensagens dos compradores.
Preço anunciado: [valor]. Mínimo: [valor]. Entrega: [lugar público e horários].
Não revele meu mínimo. Me dê uma resposta pronta para copiar por comprador.
Mensagens: [cole aqui]
```

**Caminho do vídeo:** no Code abra **Plugins → Conectores → Claude in Chrome** (o nome pode variar), entre você mesmo no Facebook e cole:

```
Veja minhas mensagens do Marketplace, negocie com cada comprador para conseguir o maior preço possível e agende a entrega com quem oferecer mais.
Meu mínimo é [valor]. Mostre cada resposta e espere meu sim antes de enviar.
```

=> [Como funciona o Claude in Chrome](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)

## As 13 skills

| Skill | Para que serve |
|---|---|
| `/mp-list` | Escreve o anúncio |
| `/mp-price` | Verifica por quanto se vende |
| `/mp-photos` | Melhora suas fotos |
| `/negotiator` | Negocia com os compradores |
| `/mp-available` | Responde "ainda está disponível?" |
| `/mp-scan` | Encontra o que vender em casa |
| `/mp-pickup` | Agenda a entrega |
| `/mp-timing` | Sugere quando publicar |
| `/mp-relist` | Renova um anúncio antigo |
| `/mp-crosspost` | Adapta o anúncio a outras plataformas |
| `/mp-bundle` | Monta kits |
| `/mp-flip` | Busca itens para revender |
| `/mp-sales` | Registra suas vendas |

## Cuide-se ao vender

- Deixe o **autopilot desligado**: assim nada é enviado sem o seu sim.
- Nunca compartilhe senhas nem **códigos de verificação**, com um comprador ou no chat.
- Entregue em lugar público e confirme o pagamento no app do seu banco.
- Revisei os arquivos desta versão e não encontrei roubo de dados nem código oculto. Foi uma revisão manual, não uma garantia: por isso o link aponta para uma versão fixa.

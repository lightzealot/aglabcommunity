---
title: "Seis prompts para o seu app com Claude não parecer modelo pronto"
summary: "Hierarquia, grade de 8, escala tipográfica, imagem em tela cheia, vidro e luz ambiente. Os seis prompts para copiar, com o antes e depois de cada um. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Você pede um app ao Claude e ele sai igual a todos: degradê roxo, cartões com emoji e tudo do mesmo tamanho. «Deixe mais bonito» não resolve, porque o Claude não sabe o que mudar. O que resolve são **seis pedidos concretos, um por um**.

=> [Ver o antes e depois de cada passo](https://comunidad.andresgomez.store/recursos/demos/seis-prompts-diseno-app-claude/index.html)

## Como usar

1. Abra no Claude o app que você já tem, ou anexe o código ou uma captura.
2. Cole **um prompt por vez**, nesta ordem. Cada um se apoia no anterior.
3. Veja o resultado antes de seguir. Se algo quebrou, diga o quê e repita esse passo.
4. Troque os números de exemplo se o seu app precisar: o importante é que a regra valha em toda a tela.

## 1. Hierarquia visual

**Coloca primeiro o número que importa.** Tudo pesava igual: seis cartões com emoji competindo entre si. Agora um único dado grande lidera e o resto acompanha.

```
Redesenhe esta tela com hierarquia visual.
1. Diga qual é o único dado que a pessoa vem buscar e coloque-o no topo, enorme (no mínimo 4 vezes o tamanho do texto normal).
2. Passe todo o resto para uma lista secundária, uma linha por dado.
3. Tire os emojis, os degradês roxos e os cartões repetidos. Use ícones de linha de uma só cor.
4. Fundo branco e uma só cor de texto com duas intensidades.
Não mude os dados nem adicione funções. Explique em duas linhas por que escolheu esse dado.
```

## 2. Grade de 8 pontos

**Dá respiro a tudo.** Os espaços eram 5, 11, 19… sem relação entre si. Com tudo em múltiplos de 8, a tela parece organizada.

```
Aplique uma grade de 8 pontos em toda a tela.
1. Cada margem, espaço, altura e preenchimento deve ser múltiplo de 8 (8, 16, 24, 32, 48, 64). Use 4 só dentro de um ícone ou etiqueta.
2. Margem lateral de 24. Todas as linhas de uma lista com a mesma altura: 56.
3. Mais espaço entre grupos diferentes do que entre itens do mesmo grupo.
4. Defina os espaços como variáveis e não deixe nenhum valor solto no código.
No final, me dê uma tabela com os valores que mudou: antes e depois.
```

## 3. Escala tipográfica

**De doze tamanhos de letra para quatro.** A tela usava doze tamanhos diferentes. Com quatro, cada texto tem um papel claro.

```
Reduza a tipografia desta tela a quatro tamanhos.
1. Conte quantos tamanhos de letra existem hoje e faça a lista.
2. Deixe só quatro: 88 para o dado principal, 28 para títulos, 17 para o texto e 13 para notas.
3. Use uma só família e no máximo dois pesos: normal e seminegrito.
4. A unidade ao lado do número grande («dias») vai em 28 e em cinza, não do mesmo tamanho do número.
5. Alinhe os números da lista à direita.
Não mude o conteúdo. Confirme no final que não sobrou um quinto tamanho.
```

## 4. Imagem em tela cheia

**Coloca você diante do seu prédio.** Organizada, mas plana. A imagem deixa de ser enfeite e vira o fundo: você entende o app sem ler.

```
Transforme a imagem principal no fundo de toda a tela.
1. Use a foto ou cena que anexo (se não houver, deixe o espaço e me diga de que foto precisa) de ponta a ponta, também atrás da barra de status.
2. Deixe uma área limpa da imagem, como o céu, atrás do dado principal.
3. Adicione um degradê suave no topo só se o texto não estiver legível. Verifique um contraste mínimo de 4.5:1.
4. Passe os dados secundários para um painel na parte de baixo.
5. Marque na imagem o ponto que importa para a pessoa com uma etiqueta pequena.
Mantenha os quatro tamanhos de letra e a grade de 8.
```

## 5. Vidro em camadas

**Faz os dados flutuarem.** O painel branco cortava a imagem em duas. Com vidro, a imagem continua atrás e os dados ficam por cima.

```
Transforme os painéis em vidro, em camadas.
1. Camada 1: a imagem. Camada 2: o painel. Camada 3: os botões.
2. Painel a 16 das bordas, cantos de 28, fundo branco a 50 %, desfoque de 20 e saturação de 150 %.
3. Borda de 1 px branca semitransparente, uma linha de luz interna no topo e uma sombra ampla e suave.
4. Use o mesmo material nos botões e nas etiquetas.
5. Não coloque vidro sobre vidro e verifique se o texto continua passando de 4.5:1.
Se o aparelho não aceitar desfoque, use um fundo sólido quase opaco.
```

## 6. Luz ambiente

**Parece que você olha a sua obra à noite.** É a mesma cena em outra hora do dia. A luz tinge a imagem, o vidro e o destaque, e tudo parece o mesmo lugar.

```
Dê luz ambiente à tela: versão noturna.
1. Use a mesma imagem e o mesmo enquadramento, ao anoitecer: céu violeta com laranja no horizonte e janelas acesas.
2. Vidro escuro tingido com a cor do céu, não cinza nem preto puro.
3. Uma só cor de destaque, tirada das luzes da imagem (âmbar), para a barra de progresso, com um brilho suave.
4. Texto em branco; as notas, em branco a 70 %.
5. Alterne entre dia e noite conforme a hora local, com uma transição de 600 ms.
Não mude posições nem tamanhos: só a luz.
```

## Revise antes de publicar

- O dado principal fica claro em um segundo.
- Todos os espaços são múltiplos de 8.
- Há quatro tamanhos de letra, não mais.
- O texto é legível sobre a imagem (contraste mínimo de 4.5:1).
- Uma só cor de destaque.

> O app «Torre Nogal» e os seus dados são um exemplo inventado para este guia, em espanhol. O resultado muda conforme o seu app, o modelo e a imagem que usar. O limite de contraste 4.5:1 é o do nível AA das diretrizes WCAG para texto normal. O PDF está em espanhol.

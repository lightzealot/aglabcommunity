---
title: "Seu PC não aguenta IA pesada: use uma GPU do Google Colab"
summary: "Como pedir uma GPU no Google Colab com o seu plano Gemini, conectá-la ao Claude Code com o Colab MCP e o que fazer se a G4 não aparecer ou não houver vaga. O PDF está em espanhol e é baixado com a sua conta grátis."
---
Quer rodar um modelo de IA grande ou renderizar uma animação 3D e o seu computador não dá conta? O **Google Colab** empresta as GPUs dele pelo navegador, e o **Google AI Pro** dá **200 unidades de computação** para usá-las. A mais potente de que você vai ouvir falar é a **G4** (NVIDIA RTX PRO 6000, **96 GB** de memória, o triplo de uma RTX 5090).

> Antes de começar: em agosto de 2026 o Google deixou a G4 só para o plano **Pro+** "por enquanto" e disse que queria devolvê-la ao Pro. Em dezembro há usuários do AI Pro que dizem recebê-la, mas não é um anúncio oficial e **eu não testei na minha conta**. Se não aparecer, veja "Se a G4 não aparecer".

=> [Abrir o Google Colab](https://colab.research.google.com)

## O que você precisa

- Um plano **Google AI Pro** pago (não vale no teste grátis).
- Ter **18 anos ou mais**.
- Estar em um país com Colab pelo Google One (Brasil, Colômbia, México, Argentina, Chile, Peru, Equador e Espanha, entre outros).
- No plano família, o benefício do Colab é do **administrador** do plano.
- Funciona só na **web**.
- Para conectar ao Claude Code: **Claude Code** no seu computador, **git** e **uv**.

## Passo a passo: peça a GPU

| Passo | O que você faz |
|---|---|
| 1 | Entre em **colab.research.google.com** com a mesma conta Google do plano. |
| 2 | Crie um novo notebook. |
| 3 | No menu do topo, abra o ambiente de execução (**Runtime**) e escolha mudar o tipo (**Change runtime type**). |
| 4 | Em acelerador de hardware, escolha a **GPU G4** e salve. |
| 5 | Confira o que recebeu: digite `!nvidia-smi` em uma célula e execute. |

Os nomes dos menus mudam conforme o idioma. Sem login você só vê CPU, GPU T4 e TPU v5e-1: é normal.

## Se a G4 não aparecer ou não houver vaga

**Não está na lista:**
1. Confira se está na conta do plano, se o plano é pago (não o teste) e se você é o administrador.
2. Confira se o seu país está na lista do Google.
3. Se estiver tudo certo, talvez o seu plano não a inclua hoje (o limite Pro+ de agosto). Não pague um plano maior por uma promessa: teste com uma GPU que aparece (por exemplo a T4).

**Está na lista, mas não é atribuída ou desconecta:**
1. O Google avisa que a disponibilidade **não é garantida**, nem pagando. Tente mais tarde.
2. Escolha outra GPU para não perder a sessão.
3. Há usuários que contam que a G4 desconecta em poucos minutos: **salve os resultados** ao longo do caminho.

## Conecte ao Claude Code com o Colab MCP

O **Colab MCP** é a ferramenta oficial do Google (código aberto, Apache 2.0) que deixa o Claude Code controlar um notebook do Colab: o Claude roda no seu computador, uma aba do Colab abre no navegador e o trabalho pesado fica na GPU do Google.

=> [Ver o Colab MCP no GitHub](https://github.com/googlecolab/colab-mcp)

Cole isto no Claude Code:

```
Conecte o Google Colab ao Claude Code com o Colab MCP (https://github.com/googlecolab/colab-mcp).
1. Verifique se tenho git e uv. Se faltar o uv, instale com: pip install uv
2. Adicione o servidor: claude mcp add --transport stdio colab-mcp -- uvx git+https://github.com/googlecolab/colab-mcp
3. Leia o README do repositório, confira se não falta nada e me diga quando reiniciar o Claude Code.
4. Não me peça senhas: se abrir uma aba do Colab, eu faço o login.
```

Reinicie o Claude Code e cole esta segunda mensagem:

```
Abra a conexão com o Colab (ferramenta open_colab_browser_connection).
Eu vou escolher a GPU na aba que abrir. Quando eu avisar, rode nvidia-smi e me diga qual GPU veio.
Se não for a que escolhi, pare e me avise antes de gastar mais unidades.
```

Na aba que abrir, repita os passos 3 e 4: é um notebook novo.

## O que pedir

- "Baixe um modelo de IA aberto que caiba na memória desta GPU e faça três perguntas a ele."
- "Renderize esta animação 3D do Blender na GPU e baixe o vídeo para mim."
- "Antes de começar, diga quantas unidades isso vai gastar e salve o resultado no meu Drive."

Quando o ambiente é desligado, **os arquivos são apagados**: baixe ou salve no Drive o que quiser guardar.

## Créditos e como não desperdiçar

- O AI Pro inclui **200 unidades de computação** (a página do Google não diz nessa frase de quanto em quanto tempo renovam; veja o saldo no Colab).
- Medições de terceiros colocam a G4 em cerca de **9 a 10 unidades por hora**, ou seja, umas **20 horas**. É uma estimativa, não um dado do Google.
- Quando acabam, o Colab volta às regras do plano grátis. Não chega uma cobrança extra por isso.
- Ao terminar, use a opção de desconectar e excluir o ambiente de execução para parar de gastar.

## Fontes (consultadas em 25 de dezembro de 2026)

- Google One, benefícios do Colab: https://support.google.com/googleone/answer/14534406
- Perguntas frequentes do Colab (disponibilidade não garantida): https://research.google.com/colaboratory/faq.html
- Aviso de agosto sobre a G4: https://github.com/googlecolab/colabtools/issues/6076
- Relato de dezembro de um usuário AI Pro com G4: https://github.com/googlecolab/colabtools/issues/6474
- A G4 e seus 96 GB: https://cloud.google.com/blog/products/compute/g4-vms-powered-by-nvidia-rtx-6000-blackwell-gpus-are-ga
- Estimativa de consumo: https://fastero.com/blog/colab-compute-units

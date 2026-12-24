---
title: "Uma IA privada na sua placa de 8 GB: instale o Loyal 6GB"
summary: "Como baixar, compilar e ligar o Loyal 6GB no seu computador para que os seus arquivos não saiam dele, com quatro prompts prontos. Guia completo para ler aqui; o PDF está em espanhol e é baixado com a sua conta grátis."
---
Cada arquivo que você envia para uma IA na nuvem sai do seu computador. O **Loyal 6GB** roda dentro da sua própria placa de vídeo: o que você escreve fica na sua máquina. É um modelo de **27 bilhões de parâmetros** baseado no Qwen 3.8 da Alibaba, comprimido de 53,8 GB para **6,16 GB**, com licença **Apache 2.0**.

> Fonte: página oficial de LoyalAI/loyal-6gb no Hugging Face, consultada em 24 de dezembro de 2026. É a primeira versão e os autores continuam treinando o modelo.

=> [Ver o Loyal 6GB no Hugging Face](https://huggingface.co/LoyalAI/loyal-6gb)

## Como cabe em tão pouco

Quase todos os números do modelo são guardados como **−1, 0 ou +1** em vez de números de 16 bits. Por isso ele ocupa 8,7 vezes menos. Nos testes publicados pela Loyal, superou o modelo completo nos seis:

| O que mede | Teste | Qwen 3.8 completo | Loyal 6GB |
|---|---|---|---|
| Seguir instruções | IFEval | 91,3 | **91,8** |
| Instruções novas | IFBench | 71,0 | **75,9** |
| Resolver problemas de usuários | τ²-bench | 80,6 | **82,4** |
| Usar ferramentas | BFCL v3 | 71,2 | **76,2** |
| Ferramentas e memória | BFCL v4 | 70,8 | **75,0** |
| Concluir tarefas | τ³-bench | 72,8 | **84,2** |

São números da própria marca; não encontrei uma verificação independente.

## O que você precisa

- **Placa NVIDIA com 8 GB de VRAM** ou mais. Também dá para compilar só para o processador, mas fica mais lento.
- **Cerca de 15 GB livres** em disco para o modelo e a compilação.
- **git**, **CMake**, um compilador de C++ (no Windows, Visual Studio Build Tools) e o **CUDA Toolkit**.
- A **CLI do Hugging Face** (comando `hf`).

No Windows, rode os comandos deste guia no **Git Bash** ou no **WSL**.

## O jeito fácil: deixe o seu agente instalar

Abra o **Claude Code, o Codex** ou o agente que você usa e cole isto:

```
Instale o modelo Loyal 6GB no meu computador para usar localmente:
https://huggingface.co/LoyalAI/loyal-6gb
Siga o Quick start do README.
1. Verifique o meu sistema, a minha placa de vídeo e quanta VRAM livre eu tenho.
2. Confira se git, CMake, um compilador de C++, o CUDA Toolkit e a CLI do Hugging Face estão instalados. Me diga o que falta e peça permissão antes de instalar algo.
3. Baixe o modelo e verifique o SHA-256 com o arquivo SHA256SUMS.
4. Clone o llama.cpp no commit de runtime/llama-cpp-base-commit.txt, aplique o patch runtime/llama-cpp-explicit-post.patch e compile o llama-server.
5. Inicie com --gpu-layers 99 e --ctx-size 8192, só em 127.0.0.1. Se não couber, reduza o contexto.
6. Faça uma pergunta de teste e me diga quanta VRAM ele usa e quantos tokens por segundo gera.
```

## Passo a passo, na mão

**1. Baixe o modelo.** É um único arquivo de 6,16 GB, mais o patch e a licença:

```
hf download LoyalAI/loyal-6gb --local-dir loyal-6gb
```

**2. Compile o llama.cpp com o patch.** Tem que ser o commit indicado pelo modelo; com a versão normal do llama.cpp ele não carrega direito:

```
git clone https://github.com/ggml-org/llama.cpp
cd llama.cpp
git checkout $(cat ../loyal-6gb/runtime/llama-cpp-base-commit.txt)
git apply ../loyal-6gb/runtime/llama-cpp-explicit-post.patch
cmake -B build -DGGML_CUDA=ON
cmake --build build --config Release -j --target llama-server
```

**3. Ligue o servidor:**

```
./build/bin/llama-server \
  --model ../loyal-6gb/loyal-6gb.gguf \
  --alias loyal \
  --ctx-size 8192 \
  --gpu-layers 99 \
  --flash-attn on \
  --jinja \
  --reasoning-format deepseek \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0 \
  --presence-penalty 1.5 \
  --host 127.0.0.1 --port 8080
```

No Windows o programa costuma ficar em `build/bin/Release/llama-server.exe`.

**4. Abra** `http://127.0.0.1:8080` **no navegador** e escreva para ele. Para confirmar que é local, desconecte a internet e pergunte de novo.

## Se não couber em 8 GB

- **Reduza o contexto.** O modelo aceita 262.144 tokens, mas essa memória se soma aos 6,16 GB. Comece com `--ctx-size 8192` e aumente aos poucos.
- **Feche o que usa a placa:** jogos, editores de vídeo e navegadores com muitas abas.
- **Se ainda falhar,** reduza `--gpu-layers` para deixar algumas camadas no processador. Vai ficar mais lento.
- **Repete ou troca nomes:** reduza `--presence-penalty` de 1.5 em direção a 0.

## Quatro usos com o prompt pronto

### 1. Caixa de entrada

```
Vou colar mensagens de clientes. Separe em três grupos: quer comprar, precisa de ajuda, não é importante.
Para cada pessoa que quer comprar, escreva uma resposta curta e simpática com o próximo passo.
Não invente preços nem datas: se faltar um dado, escreva [FALTA].

MENSAGENS:
[cole aqui as mensagens]
```

### 2. Um mês de conteúdo

```
Estes são comentários de vídeos do meu nicho. Agrupe pelo que as pessoas pedem ou não entendem, do tema mais repetido ao menos repetido.
Depois me dê 30 ideias de publicações. Para cada uma: gancho, o que eu ensino e qual comentário inspirou.

COMENTÁRIOS:
[cole aqui os comentários]
```

### 3. Arquivos privados

```
Leia este contrato e responda em linguagem simples:
1. O que ele me obriga a fazer e em quais datas.
2. O que acontece se alguma parte descumprir.
3. Quais cláusulas eu deveria revisar com um advogado e por quê.
Cite o texto exato de cada cláusula que mencionar.

CONTRATO:
[cole aqui o texto]
```

### 4. Atendimento noturno

```
Você é o assistente de atendimento de [negócio]. Responda só com as informações abaixo.
Se a resposta não estiver aí, diga: "Vou verificar com a equipe e te escrevo amanhã", e resuma o caso em uma linha para mim.

INFORMAÇÕES DO NEGÓCIO:
[horários, entregas, trocas, perguntas frequentes]
```

## O que saber antes de usar em um negócio

- **Ele não lê o seu e-mail sozinho.** Para olhar a caixa de entrada, buscar pedidos ou abrir tickets é preciso conectar ferramentas. O servidor oferece uma API compatível com a da OpenAI em `http://127.0.0.1:8080/v1` e aceita chamadas de ferramentas.
- **Deixe em 127.0.0.1.** Assim ele só responde ao seu computador. Se abrir para a rede de um escritório, coloque senha e controle de acesso.
- **Local não significa conformidade automática.** Um escritório ou uma clínica ainda precisa cumprir as suas regras de dados: criptografia, permissões e backups.
- **Revise o que ele escreve** antes de enviar a um cliente. Como qualquer IA, ele pode errar.
- **Confira o download** com o SHA-256 oficial: `fd6c4ab8bad7bd626b70c14fe139818b2501c54ced96130672afc01aed8ec079`.

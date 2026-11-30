---
title: "Seu PC não aguenta uma IA gigante? Colibri e qual modelo cabe na sua RAM"
summary: "Repositório grátis escrito em C que deixa na RAM o essencial do modelo e lê o resto do seu SSD. Instalação no Windows, Mac e Linux, tabela de modelos por RAM e os limites reais de velocidade e disco. Leia o guia completo aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
Colibri é um motor **grátis e de código aberto**, escrito em C, para testar modelos de IA muito grandes no computador que você já tem. Ele deixa na RAM a parte do modelo que sempre trabalha e lê o resto do seu SSD. Aqui estão o repositório, como instalar e a tabela de qual modelo cabe na sua RAM.

**Antes de começar:** um modelo **ligar** não significa que ele responde rápido. Com os modelos maiores você pode esperar vários segundos por cada token e precisa de centenas de gigas livres. Os números abaixo vêm do README do projeto, lido em 27 de novembro de 2026.

=> [Ir ao repositório no GitHub](https://github.com/JustVugg/colibri)

## O que é

| Dado | Valor (em 27 de nov. de 2026) |
|---|---|
| Estrelas no GitHub | 53.7k |
| Forks | 6.5k |
| Licença do motor | Apache-2.0 (cada modelo tem a sua) |
| Versão atual | v2.2.0 |
| Sistemas | Windows, macOS e Linux |
| Placa de vídeo | Opcional |

## Como funciona

Os modelos grandes desse tipo se chamam **mistura de especialistas** (MoE): são feitos de muitas partes, e para cada token só poucas trabalham. Segundo o README, o GLM-5.2 tem 744 bilhões de parâmetros e usa cerca de 40 bilhões por token.

- **RAM:** guarda a parte que sempre trabalha e, em cache, os especialistas que você mais usa.
- **SSD:** guarda os outros especialistas e entrega quando o modelo pede.
- **Placa de vídeo:** se você tiver, ela guarda os especialistas mais usados e as camadas densas.
- **O importante:** o lugar onde cada especialista fica muda a velocidade, não a resposta.

## Qual modelo cabe na sua RAM

A coluna **RAM** tem dois números: com menos que o primeiro o modelo não liga; a partir do segundo ele funciona como nas medições do autor. A velocidade é medida em tokens por segundo (um token é mais ou menos um pedaço de palavra).

| Sua RAM | Modelo | RAM (liga / recomendada) | Download | Velocidade medida pelo autor |
|---|---|---|---|---|
| 8 GB | Inkling-2-Mini IQ2_XXS | 4 / 12 GB | 9 GB | 8.4 tok/s em CPU |
| 8 GB | Qwen3-Coder-30B (código) | 8 / 18 GB | 19 GB | 8.5 a 9.6 tok/s com todos os especialistas na RAM; 5.1 com só uma parte |
| 16 GB | Qwen3.6-35B (chat) | 10 / 20 GB | 23 GB | 6.0 em CPU; 30.0 com uma RTX 3070 |
| 16 GB | DeepSeek V4 Flash (284B) | 16 / 32 GB | 167 GB | 0.93 com 32 GB só em CPU; 1.5 a 1.6 com RTX 5080 |
| 16 GB | GLM-5.2 (744B) | 16 / 24 GB | 429 GB | 0.05 a 0.1 em um notebook de 25 GB; 1.83 em uma máquina de 128 GB |
| 32 GB | Qwen3.8-Flash-Next | 24 / 32 GB | 186 GB | 1.91 a 2.56 em CPU |
| 32 GB | Kimi K3 (2.8T) | 32 / 64 GB | 1.56 TB | cerca de 9.4 segundos **por token** |

As velocidades dependem da máquina de cada teste e do SSD. No seu PC podem ser diferentes.

**Por onde começar:** com 8 a 16 GB de RAM, teste primeiro um modelo pequeno (Qwen3-Coder ou Qwen3.6). Os gigantes servem para experimentar, não para conversar com fluidez.

## Do que você precisa

- Um computador com no mínimo **8 GB de RAM** (16 GB ou mais é melhor, segundo o projeto).
- **22 GB livres** no disco para o menor modelo do assistente de instalação. Para os modelos grandes, um SSD NVMe rápido.
- Internet para baixar o modelo. Se você interromper o download, ele continua de onde parou.

## Instalação no Windows

1. Entre no repositório, toque em **Code** e depois em **Download ZIP**.
2. Descompacte o ZIP.
3. Dê dois cliques em **START-HERE.bat**. Se faltar o Python, ele oferece instalar.

## Instalação no Linux (Ubuntu e Debian)

```
sudo apt install git python3 build-essential
git clone https://github.com/JustVugg/colibri
cd colibri
./start-here.sh
```

## Instalação no Mac (com Homebrew)

```
xcode-select --install
brew install libomp git python
git clone https://github.com/JustVugg/colibri
cd colibri
./start-here.sh
```

## O que o assistente faz

1. **Analisa seu PC:** RAM, disco livre, processador e placas de vídeo.
2. **Recomenda um modelo.** Você responde uma única pergunta e com Enter aceita a recomendação.
3. **Prepara o motor:** compila ou baixa a versão pronta.
4. **Baixa o modelo** com barra de progresso.
5. **Abre o chat** no seu navegador, em `http://127.0.0.1:8000/`.

Para ver todos os modelos comparados com a sua máquina antes de baixar, adicione `--list`:

```
./start-here.sh --list
```

No Windows é `START-HERE.bat --list`. Para guardar os modelos em outro disco use `--dir`.

## Se você preferir que seu assistente de IA instale

O projeto traz instruções para assistentes de código. Revise o que ele vai instalar antes de aceitar.

```
Set up colibri on this machine following docs/AI_SETUP.md from https://github.com/JustVugg/colibri
```

## Limites que você precisa conhecer

- **Velocidade:** os modelos gigantes respondem muito devagar em um PC de casa.
- **Disco:** há modelos de 167 GB, 429 GB e até 1.56 TB.
- **Licenças:** o motor é Apache-2.0, mas cada modelo tem sua própria licença. Confira antes de usar em um trabalho.
- **Projeto em movimento:** é atualizado com frequência; os números e os modelos podem mudar.

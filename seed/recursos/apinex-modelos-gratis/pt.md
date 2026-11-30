---
title: "Modelos de IA grátis com uma única chave de API: guia do APInex"
summary: "Se você paga suas chaves de API todo mês, veja como testar o APInex: o que é grátis e em quais condições, os 11 modelos sem assinatura e como colar a chave no Claude Code, no Codex ou no seu app. É um serviço de terceiros. Leia o guia completo aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
O APInex é um serviço de terceiros que dá **uma única chave de API** para usar vários modelos de IA, com um grupo grátis que inclui GPT-6 Luna, DeepSeek V4, GLM 5.3 e Qwen 3.8 Max. Aqui estão o link, como obter sua chave e como colá-la no Claude Code, no Codex ou no seu app.

=> [Abrir o APInex](https://apinex.bond)

**Antes de começar:** não é da OpenAI, da Anthropic nem do Google, e não tem vínculo com eles. Tudo o que você enviar passa pelos servidores deles. Use para testes e projetos pessoais e não passe código privado, chaves nem dados de clientes. Não revisamos os termos nem a política de dados deles: leia antes de se cadastrar.

## O que é grátis e o que não é

| Dado (conferido em 28 de nov. de 2026) | Valor |
|---|---|
| Tokens diários nos modelos grátis | 25 milhões, **depois de uma recarga única de US$ 5 ou mais** |
| Check-in diário | Obrigatório se você não tem assinatura |
| Renovação da cota | Todo dia às 00:00 UTC (19h em Bogotá) |
| Gasto da cota | Cada modelo grátis multiplica o consumo entre ×1 e ×5 |
| Modelos `free/` sem assinatura | 11 (outros da lista pedem assinatura) |

Com um modelo ×4, seus 25 milhões rendem como uns 6,25 milhões de tokens reais. Não testamos quanto recebe uma conta que nunca recarregou.

## Modelos grátis sem assinatura

- GPT-6 Luna
- DeepSeek V4 Pro, V4 Flash e V4.1 Flash
- GLM 5.3, GLM 5.3 Flash e GLM 5.3 FlashX
- Qwen 3.8 Max
- Gemini 4 Hydrogen
- MiniMax M3.1 Flash
- Drex 2.0

A lista muda. Veja a atual, com o multiplicador de cada um, em [apinex.bond/models](https://apinex.bond/models).

## Passo 1. Crie sua conta

1. Entre em [apinex.bond](https://apinex.bond) e toque em **Register**.
2. O cadastro é com o Google e pede uma conta pessoal `@gmail.com`. Use uma conta secundária se não quiser vincular a principal.
3. Leia os termos e a política de privacidade antes de aceitar.

## Passo 2. Copie sua chave de API

No painel, crie uma chave e copie. Ela começa com `sk-apx`. Guarde como uma senha: não cole em um chat nem suba para o GitHub.

O endereço compatível com a OpenAI é:

```
https://api.apinex.bond/v1
```

## Passo 3. Teste

Coloque sua chave na primeira linha e execute em um terminal do Mac, Linux ou Git Bash:

```
export APINEX_KEY="sk-apx-sua-chave"
curl https://api.apinex.bond/v1/chat/completions \
  -H "Authorization: Bearer $APINEX_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"free/glm-5.3","messages":[{"role":"user","content":"Responda apenas: funciona"}]}'
```

## Passo 4. Use no Claude Code

Segundo o guia do APInex, bastam duas variáveis. Digite-as **só no terminal onde você vai testar**, não no seu perfil: enquanto estiverem ativas, suas mensagens e seu código vão para o APInex.

```
export ANTHROPIC_BASE_URL="https://api.apinex.bond"
export ANTHROPIC_API_KEY="sk-apx-sua-chave"
claude --model free/glm-5.3
```

No PowerShell:

```
$env:ANTHROPIC_BASE_URL="https://api.apinex.bond"
$env:ANTHROPIC_API_KEY="sk-apx-sua-chave"
claude --model free/glm-5.3
```

Para voltar ao seu Claude normal, feche esse terminal. O site deles também oferece um comando que baixa um script e executa: não recomendamos, faça com as variáveis.

## Passo 5. Codex ou outro app

O guia do APInex para o Codex usa estas variáveis:

```
export OPENAI_BASE_URL="https://api.apinex.bond/v1"
export OPENAI_API_KEY="sk-apx-sua-chave"
```

Se a sua versão do Codex não as ler, defina o provedor no arquivo de configuração dele. Em qualquer outro app compatível com a OpenAI, cole o endereço base, sua chave e o nome do modelo.

Não testamos essas configurações com uma conta própria: elas vêm dos guias de [apinex.bond/integrations](https://apinex.bond/integrations).

## Prompt para pedir ajuda ao seu agente

```
Quero testar uma API compatível com a OpenAI em um projeto de teste, sem dados privados.
Endereço base: https://api.apinex.bond/v1
Modelo: free/glm-5.3
A chave está na variável de ambiente APINEX_KEY. Não escreva a chave em nenhum arquivo.
Crie um script mínimo que faça uma pergunta ao modelo, mostre a resposta e os tokens usados e explique qualquer erro em palavras simples.
```

## Se algo falhar

- **401:** a chave foi copiada errado ou você a revogou.
- **Não deixa usar um modelo grátis:** confira o check-in do dia e se esse modelo pede assinatura.
- **A cota acabou:** espere a renovação ou troque para um modelo com multiplicador menor.
- **Respostas lentas ou quedas:** veja o status do serviço no site deles. Não use em nada que não possa falhar.

---
title: "Echo Dot Assist: troque o cérebro da Alexa pelo Claude (guia)"
summary: "Transforme um Echo Dot antigo em um alto-falante do Home Assistant que responde com o Claude: quais Echos servem, o que você precisa, a instalação em 5 passos, um prompt para o Claude Code e os riscos. O PDF para baixar está em espanhol."
---
## O que é

**Echo Dot Assist** é um projeto grátis e de código aberto (licença MIT) que tira o cérebro da Alexa de um Amazon Echo e o transforma em um alto-falante do **Home Assistant**. Ele mantém o microfone e a palavra de ativação do Echo, mas não fala mais com a Amazon: fala com o seu Home Assistant, e lá você escolhe quem responde, por exemplo o **Claude**.

Em 13-12-2026 ele tem cerca de 2.200 estrelas no GitHub e recebe atualizações quase todo dia.

=> [Ver o projeto no GitHub](https://github.com/Gamer92000/echo-dot-assist)

## Qual Echo serve

| Modelo | Status (conferido em 13-12-2026) |
|---|---|
| Echo Dot 2ª geração (2016) | Funciona, por micro-USB, sem solda |
| Echo Dot 3ª geração | Funciona (atenção: o de 2019-2020 com código C78MP8 e o que tem relógio não servem) |
| Echo 2ª geração (2017) | Funciona, mas é preciso abrir e soldar o USB |
| Echo Show 5 e Echo Show 8 (1ª e 2ª geração) | Funcionam, por micro-USB, sem solda |
| Echo Input (2018) | Funciona, sem alto-falante próprio |
| Echo Dot 5ª geração e Echo 4ª geração | Em testes: precisa de solda e a instalação é manual |

Antes de comprar um usado, confira o modelo exato na [lista de Echos compatíveis](https://github.com/Gamer92000/echo-dot-assist#supported-echos).

## O que você precisa

| Requisito | Detalhe |
|---|---|
| Um Echo compatível | Quanto mais antiga a versão do software, mais provável que o desbloqueio funcione. **Não configure com o app da Alexa nem conecte ao wi-fi** antes de instalar: uma atualização pode fechar o desbloqueio |
| Um PC com Linux | Linux instalado ou num pendrive (macOS, máquina virtual ou WSL não servem, porque o desbloqueio precisa de USB direto). Se o seu Echo já está desbloqueado, também dá com Windows e Git Bash |
| Home Assistant 2026.8 ou superior | Com um assistente de voz (Assist) funcionando: voz para texto, agente de conversa e texto para voz |
| Wi-fi comum | Com senha WPA2 ou sem senha, que alcance o seu Home Assistant |

## Como instalar em 5 passos

1. Abra o **Claude Code** no seu PC com Linux e cole o prompt abaixo: ele baixa o projeto e te acompanha na instalação.
2. O instalador (`scripts/setup.sh`) confere o seu PC, baixa o que falta e pede para você conectar o Echo por USB.
3. **O desbloqueio você faz à mão**, seguindo o tópico do XDA do seu modelo que o instalador mostra. Esse passo não é automatizado, a pedido do autor. Ele apaga o Echo, então pede que você digite `yes` antes.
4. O instalador termina sozinho: instala o software, conecta ao seu wi-fi e deixa tudo pronto.
5. O Echo aparece no Home Assistant: adicione, escolha o seu assistente de voz e diga "Alexa".

```
Clone https://github.com/Gamer92000/echo-dot-assist e leia o README e a página do meu modelo de Echo (é um Echo Dot de 3ª geração; confirme comigo antes de seguir). Verifique se o meu PC cumpre os requisitos, instale o que faltar e rode scripts/setup.sh. Explique cada passo antes de executar e me avise quando eu tiver que fazer algo à mão, como o desbloqueio. Não execute nada que apague ou desbloqueie o Echo sem eu dizer que sim.
```

## Coloque o Claude como cérebro

O Echo fala com o **assistente de voz do Home Assistant**. Para o Claude responder:

1. No Home Assistant, adicione a integração **Anthropic** com a sua chave da API do Claude (paga por uso).
2. Crie ou edite o seu assistente de voz e escolha o Claude como **agente de conversa**.
3. No Echo, escolha esse assistente. A partir daí, o Claude responde o que você diz ao Echo e pode acender luzes, subir persianas ou mudar o termostato de tudo o que você tem no Home Assistant.

Se preferir o ChatGPT, o passo é o mesmo com a integração da OpenAI.

## O que saber antes

- **É por sua conta e risco.** O próprio projeto avisa que o código foi escrito por uma IA (Claude), não tem auditoria e que a instalação pode estragar o Echo para sempre.
- **O desbloqueio é manual** e depende da versão do software do seu Echo: se ele atualizou, pode não funcionar.
- **Os "10 dólares"** são o que um Echo Dot usado costuma custar no Marketplace; os preços mudam conforme o país e o estado.
- **Segurança:** antes de dar ao Claude o controle de fechaduras ou da porta, pense no que acontece se ele entender mal uma ordem. Comece por luzes e música.

=> [Ver o projeto no GitHub](https://github.com/Gamer92000/echo-dot-assist)

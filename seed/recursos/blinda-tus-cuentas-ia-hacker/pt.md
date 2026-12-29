---
title: "Blinde suas contas: a IA que invade em horas procura sua senha antiga"
summary: "A lista para fechar suas contas hoje: verificação em duas etapas, atualizações, senhas antigas, acessos esquecidos e chaves de API. E o que é o Artex, com fontes. Leia o guia aqui; o PDF e o checklist estão em espanhol e são baixados com a sua conta grátis."
---
Existe uma inteligência artificial que, em algumas invasões, foi da primeira tentativa ao **acesso privilegiado em menos de 3 horas**. Sem mágica: ela aproveita **senhas antigas, portas mal fechadas e contas que ninguém lembra**. Esta é a lista para fechar as suas hoje.

## A lista de hoje (nesta ordem)

| # | O que você faz | Para quê |
|---|---|---|
| 1 | Ative a **verificação em duas etapas** no seu e-mail principal | Quem controla o seu e-mail consegue redefinir quase todo o resto |
| 2 | Ative também no banco, redes sociais, WhatsApp, GitHub e no domínio ou hospedagem | A senha sozinha deixa de bastar |
| 3 | **Atualize** o sistema do celular e do computador, o navegador, o roteador e os apps | Fecha falhas que já são públicas |
| 4 | Troque **senhas antigas ou repetidas** e use um gerenciador de senhas | Um vazamento deixa de abrir várias contas |
| 5 | Encerre **sessões e aparelhos** que você não reconhece | Se alguém já entrou, sai |
| 6 | Remova os **apps conectados** que não usa mais | São acessos que continuam vivos |
| 7 | **Revogue e crie de novo** suas chaves de API e coloque um limite de gasto | Uma chave roubada é paga com o seu cartão |

### Links oficiais

=> [Google: ativar a verificação em duas etapas](https://support.google.com/accounts/answer/185839)

=> [Google: ver os aparelhos com acesso](https://support.google.com/accounts/answer/3067630)

=> [Google: revisar apps conectados](https://support.google.com/accounts/answer/13533235)

=> [GitHub: revisar apps autorizados](https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/reviewing-your-authorized-oauth-apps)

Se puder escolher, use uma **chave de segurança, uma passkey ou um app de códigos** em vez de SMS. E guarde os **códigos de backup** em um lugar seguro.

## Suas chaves de IA

Se você usa a API do Claude, da OpenAI ou outra:

1. Crie a chave nova.
2. Troque nos seus projetos e teste se funciona.
3. Revogue a antiga.
4. Coloque um **limite de gasto** e acompanhe o consumo.
5. Nunca envie para o GitHub nem cole em um chat: guarde em variáveis de ambiente.

=> [Boas práticas de chaves do Claude](https://support.claude.com/en/articles/9767949-api-key-best-practices)

=> [Boas práticas de chaves da OpenAI](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

## Se você tem uma empresa

Esta lista se baseia no aviso do FBI sobre o Artex, em palavras simples, com conselhos nossos marcados como **(conselho nosso)**:

- **Faça o inventário de tudo o que está na internet**, inclusive portais de fornecedores, apps de funcionários, sistemas antigos e integrações.
- **Deixe painéis de administração, backups e publicação** só para redes de confiança.
- **Menos permissões:** cada pessoa e cada app com o necessário. Remova acessos de ex-funcionários e fornecedores **(conselho nosso)**.
- **Procure chaves escondidas** em código, variáveis de ambiente e bancos de dados, e troque as expostas.
- **Coloque limites e alertas** no que puder tirar muitos dados de uma vez.
- Tenha **backups** e teste a restauração **(conselho nosso)**.

## O que aconteceu com o Artex

- É uma plataforma de **testes de segurança com vários agentes de IA**. Um **desenvolvedor** publicou de graça no GitHub em julho de 2026 e retirou em **8 de outubro** após denúncias de abuso. As cópias continuam circulando.
- Não tem modelo próprio: conecta-se um externo. Segundo o FBI, os modelos chineses são os mais usados. A CrowdStrike também achou sessões do Claude Code no ataque a bancos da Coreia do Sul.
- Um único grupo foi atrás de **cerca de 290 organizações em quase 60 países** (segundo a CrowdStrike). Também houve ataques a bancos na Coreia do Sul e a dezenas de empresas no Japão.
- Sobre o sistema policial dos Estados Unidos (NCIC) há uma **suspeita de autoridades** publicada na imprensa. O aviso do FBI sobre o Artex **não** atribui o caso a ele.
- Em outro ataque, de 2025, os invasores enganaram o Claude dividindo o trabalho em **tarefas pequenas** que pareciam normais.

**Fontes** (consultadas em 29 de dezembro de 2026):

=> [Aviso do FBI FLASH-20261113-001](https://www.ic3.gov/csa/2026/261113.pdf)

=> [Help Net Security: as organizações atacadas](https://www.helpnetsecurity.com/2026/12/21/vapor-panda-artex-ai-attacks/)

=> [BleepingComputer: o ataque a bancos da Coreia](https://www.bleepingcomputer.com/news/security/hacker-used-artex-ai-and-claude-agents-to-target-south-korean-banks/)

=> [Anthropic: o ataque de 2025](https://www.anthropic.com/news/disrupting-AI-espionage)

## Se você acha que já entraram

1. A partir de um aparelho limpo, troque a senha do **e-mail principal** e encerre todas as sessões.
2. Procure encaminhamentos, filtros, e-mails e telefones de recuperação que não reconhece.
3. Revogue chaves de API e apps conectados.
4. Avise o seu banco e **não apague** os registros: são evidência.

Veja também [Blinde seu servidor](https://comunidad.andresgomez.store/recursos/blinda-tu-servidor) e [Blinde seu WhatsApp](https://comunidad.andresgomez.store/recursos/blinda-tu-whatsapp).

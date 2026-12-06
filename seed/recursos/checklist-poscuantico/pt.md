---
title: "Checklist pós-quântico: blinde seu banco, suas mensagens e suas senhas"
summary: "O que a NSA pediu em 2 de dezembro de 2026, o que está em risco de verdade e um checklist de 8 passos para proteger seu banco, suas mensagens e suas senhas hoje. Guia completo para ler aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
Em 2 de dezembro de 2026 a **NSA** pediu para acelerar a migração para a **criptografia pós-quântica** depois que empresas de IA revelaram descobertas que afetam criptografias que usamos hoje, sem dizer quais. No mesmo dia, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI e Oracle assinaram uma declaração de apoio. Este guia explica o que aconteceu, o que está em risco de verdade e o que fazer hoje para blindar seu banco, suas mensagens e suas senhas.

## O que aconteceu (e o que não aconteceu)

- **2 dez 2026 · NSA:** pediu aos donos e fornecedores de sistemas de segurança nacional que «acelerem imediatamente» a transição para a criptografia pós-quântica.
- **Declaração conjunta ONCD, NSA e CISA:** esclarece que esses avanços **não são uma ameaça imediata nem generalizada**.
- **Declaração das empresas:** apoiam migrar para os algoritmos pós-quânticos do NIST o quanto antes. A página da Anthropic hoje também lista a **Meta** entre os signatários.
- **Matthew Prince (CEO da Cloudflare):** «Do not ignore this». E quando perguntaram o que estava em risco: «Assume anything that uses RSA or Elliptic Curve cryptography».
- **O que ninguém provou:** que o RSA esteja quebrado. As agências não citaram algoritmos.

**Atenção:** a demonstração da hipótese de Riemann atribuída ao Claude (20 nov 2026) está certificada em Lean, mas matemáticos independentes ainda estão revisando.

## Por que isso te afeta mesmo sem ameaça imediata

O problema de fundo se chama **«guarde agora, decifre depois»**: alguém pode copiar hoje seus dados criptografados e guardá-los, para abri-los quando a tecnologia permitir. Se um dado precisa continuar secreto daqui a 10 anos, ele já está em risco hoje.

| Usa criptografia de chave pública (o que preocupa) | Resiste melhor |
|---|---|
| RSA | AES-256 (criptografia simétrica) |
| Curvas elípticas (ECC, ECDH, ECDSA) | SHA-256 e SHA-3 |
| Conexões HTTPS antigas | ML-KEM e ML-DSA (padrões pós-quânticos do NIST) |

## Checklist pós-quântico em 8 passos

1. **Atualize tudo hoje:** sistema operacional, navegador e apps. Chrome, Edge e Firefox já usam troca de chaves pós-quântica híbrida com muitos sites, mas só se estiverem atualizados.
2. **Mensagens sensíveis por apps com criptografia pós-quântica:** Signal (protocolo PQXDH) e iMessage (PQ3) já incorporam. Mantenha o app atualizado.
3. **Um gerenciador de senhas e uma senha diferente para cada site.** Se uma vazar, as outras não caem.
4. **Ative chaves de acesso (passkeys) ou 2FA por app**, não por SMS, no seu banco, no seu e-mail e nas suas redes.
5. **Seu banco:** ative alertas de cada movimentação, revise os dispositivos vinculados e encerre as sessões que não reconhecer.
6. **O que precisa ficar secreto por anos, criptografe você mesmo:** escrituras, prontuários, contratos. Compacte com AES-256 (por exemplo, 7-Zip) e envie a senha por outro canal.
7. **Se você tem cripto:** não aja por pânico, não reutilize endereços e desconfie de quem pedir para «migrar seus fundos para uma carteira quântica».
8. **Se você tem um negócio:** faça um inventário de onde usa RSA e ECC e pergunte aos seus fornecedores (hospedagem, VPN, banco) quando vão suportar ML-KEM.

## Cuidado com golpes

O medo vende. Nestes dias vão chegar e-mails e mensagens usando a notícia:

- «Sua conta não está segura contra a computação quântica: verifique seus dados aqui».
- «Mova seus bitcoins para esta carteira pós-quântica».
- «Instale este patch quântico».

Nenhum banco ou agência vai pedir suas senhas ou frases-semente por um link. Sempre digite o endereço você mesmo.

## Datas para ficar de olho

| Quem | O quê | Quando |
|---|---|---|
| NIST | Publicou os padrões ML-KEM, ML-DSA e SLH-DSA | Agosto de 2024 |
| NSA (CNSA 2.0) | Novos sistemas de segurança nacional prontos para algoritmos pós-quânticos | A partir de 2027 |
| Cloudflare | Antecipou sua migração pós-quântica completa | De 2029 para 2027 |
| Governo dos EUA | Prazo geral de transição | 2035 |

## Fontes

=> [NSA · comunicado de 2 de dezembro de 2026](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
=> [ONCD, NSA e CISA · declaração conjunta](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)
=> [Anthropic · declaração conjunta das empresas](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
=> [Al Jazeera · as gigantes de tecnologia pedem a migração](https://aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning)

---
title: "Blinde seu servidor: o checklist de VPS que os bots não querem que você veja"
summary: "Os bots tentam entrar num servidor novo em segundos. Este é o checklist do vídeo para blindar sua VPS (Ubuntu, nginx e Docker): chaves SSH, UFW, o arquivo .env e as portas do Docker que pulam o firewall. Leia o guia completo aqui; o PDF (em espanhol) é baixado com sua conta grátis."
---
Você subiu seu app num servidor e acha que ninguém sabe. **Os bots já estão testando.** Este é o checklist do vídeo para blindar sua VPS (Ubuntu, nginx e Docker) numa tarde.

## Por que te encontram tão rápido

| Dado | Fonte |
|---|---|
| A primeira tentativa de invadir um servidor-armadilha na AWS chegou em **52 segundos** (São Paulo) | Sophos, "Exposed: Cyberattacks on Cloud Honeypots", abril de 2019 |
| **80%** de 320 servidores-armadilha com senhas fracas caíram em **24 horas**; todos, em uma semana | Unit 42 (Palo Alto Networks), novembro de 2021 |
| O ZMap varre **todo o IPv4** (cerca de 4,29 bilhões de endereços) em **menos de 45 minutos** | Artigo do ZMap, USENIX Security 2013 |

Seu servidor não precisa ser famoso: basta responder.

## 1. Entre com chaves SSH, não com senha

No **seu computador**, crie a chave e envie para o servidor:

```
ssh-keygen -t ed25519
ssh-copy-id usuario@IP_DO_SEU_SERVIDOR
```

No **servidor**, edite `/etc/ssh/sshd_config` e deixe estas duas linhas:

```
PasswordAuthentication no
PermitRootLogin no
```

Reinicie o serviço:

```
sudo systemctl restart ssh
```

**Antes de fechar a sessão**, abra outro terminal e confira que você entra com a chave. Se não, você fica trancado do lado de fora.

## 2. Abra só as portas que você usa (UFW)

```
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw enable
sudo ufw status verbose
```

- `Nginx Full` abre a 80 e a 443; só existe se o nginx estiver instalado.
- Libere o **OpenSSH antes** do `ufw enable`.
- Com `default deny`, as portas fechadas param de responder com um "reset": ficam em silêncio e o bot não sabe que tem alguém ali.

## 3. Tire o .env da pasta que você serve

A primeira coisa que os bots pedem no seu site é `/.env`, onde ficam as senhas e chaves do seu app.

| Caminho | O que é |
|---|---|
| `/var/www/meu-app/` | O que a internet vê: o `.env` **não** vai aqui |
| `/home/app/.env` | Fora da parte pública |

No nginx, bloqueie os arquivos ocultos dentro do bloco `server`:

```
location ~ /\.(?!well-known) { deny all; }
```

Teste de fora: `curl -I https://seu-dominio/.env` tem que dar **403** ou **404**, nunca 200.

## 4. Atenção: o Docker pula o UFW

As portas que você publica com `docker run -p` criam regras próprias de iptables que passam **por cima do UFW** (a documentação do Docker explica em "Packet filtering and firewalls").

```
# errado: aberto para toda a internet
docker run -p 8080:80 nginx

# certo: só dentro do servidor, e o nginx serve
docker run -p 127.0.0.1:8080:80 nginx
```

- **Nunca exponha a API do Docker (porta 2375).** Quem chegar ali pode subir um container, por exemplo um minerador de cripto.
- Para gerenciar o Docker de longe, use SSH: `DOCKER_HOST=ssh://usuario@IP`.
- Bancos de dados (3306, 5432, 6379): só em `127.0.0.1` ou na rede interna do Docker.

## 5. Seu domínio fica público a partir do certificado

Cada certificado HTTPS fica registrado num log de **Certificate Transparency**, e qualquer um pesquisa no [crt.sh](https://crt.sh). Um subdomínio "secreto" não protege nada: coloque senha no staging e nos painéis de administração.

## 6. Extras que valem a pena

```
sudo apt install unattended-upgrades
sudo apt install fail2ban
```

- `unattended-upgrades`: instala sozinho os patches de segurança.
- `fail2ban`: bloqueia os IPs que erram muitas vezes seguidas.
- Verifique seu servidor **de outra máquina**: `nmap -Pn IP_DO_SEU_SERVIDOR`. Só deveriam aparecer 22, 80 e 443.

## O checklist

1. Chaves SSH e login por senha desligado.
2. Root sem acesso por SSH.
3. UFW com OpenSSH, web e `default deny`.
4. `.env` fora de `/var/www`.
5. Docker publicado em `127.0.0.1` e sem a 2375 aberta.
6. Atualizações automáticas, fail2ban e uma passada de nmap.

## Fontes

- [Sophos: Cybercriminals attack cloud server honeypot within 52 seconds](https://www.sophos.com/en-us/press/press-releases/2019/04/cybercriminals-attack-cloud-server-honeypot-within-52-seconds)
- [Unit 42: Observing Attacks Against Hundreds of Exposed Services in Public Clouds](https://unit42.paloaltonetworks.com/exposed-services-public-clouds/)
- [Docker: Packet filtering and firewalls](https://docs.docker.com/engine/network/packet-filtering-firewalls/)
- [ZMap: Fast Internet-Wide Scanning (USENIX Security 2013)](https://www.usenix.org/conference/usenixsecurity13/technical-sessions/paper/durumeric)

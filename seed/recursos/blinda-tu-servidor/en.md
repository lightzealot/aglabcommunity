---
title: "Lock down your server: the VPS checklist bots don't want you to see"
summary: "Bots try to get into a fresh server within seconds. This is the checklist from the video to lock down your VPS (Ubuntu, nginx and Docker): SSH keys, UFW, the .env file and the Docker ports that skip your firewall. Read the full guide here; the PDF (in Spanish) downloads with your free account."
---
You put your app on a server and think nobody knows it's there. **Bots are already trying it.** This is the checklist from the video to lock down your VPS (Ubuntu, nginx and Docker) in one afternoon.

## Why they find you so fast

| Fact | Source |
|---|---|
| The first attempt to break into an AWS honeypot came after **52 seconds** (São Paulo) | Sophos, "Exposed: Cyberattacks on Cloud Honeypots", April 2019 |
| **80%** of 320 honeypots with weak credentials were compromised within **24 hours**; all of them within a week | Unit 42 (Palo Alto Networks), November 2021 |
| ZMap scans **all of IPv4** (about 4.29 billion addresses) in **under 45 minutes** | ZMap paper, USENIX Security 2013 |

Your server doesn't need to be famous: it only needs to answer.

## 1. Log in with SSH keys, not a password

On **your computer**, create the key and copy it to the server:

```
ssh-keygen -t ed25519
ssh-copy-id user@YOUR_SERVER_IP
```

On the **server**, edit `/etc/ssh/sshd_config` and keep these two lines:

```
PasswordAuthentication no
PermitRootLogin no
```

Restart the service:

```
sudo systemctl restart ssh
```

**Before you close the session**, open another terminal and check that you can log in with the key. If not, you lock yourself out.

## 2. Open only the ports you use (UFW)

```
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw enable
sudo ufw status verbose
```

- `Nginx Full` opens 80 and 443; it only exists if nginx is installed.
- Allow **OpenSSH before** `ufw enable`.
- With `default deny`, closed ports stop answering with a "reset": they go silent and the bot can't tell anyone is there.

## 3. Move the .env out of the folder you serve

The first thing bots request on your site is `/.env`, where your app's passwords and keys live.

| Path | What it is |
|---|---|
| `/var/www/my-app/` | What the internet sees: the `.env` does **not** go here |
| `/home/app/.env` | Outside the public folder |

In nginx, block hidden files inside the `server` block:

```
location ~ /\.(?!well-known) { deny all; }
```

Check from outside: `curl -I https://your-domain/.env` must return **403** or **404**, never 200.

## 4. Careful: Docker skips UFW

Ports you publish with `docker run -p` create their own iptables rules that go **around UFW** (Docker's documentation explains it in "Packet filtering and firewalls").

```
# bad: open to the whole internet
docker run -p 8080:80 nginx

# good: only inside the server, and nginx serves it
docker run -p 127.0.0.1:8080:80 nginx
```

- **Never expose the Docker API (port 2375).** Anyone who reaches it can start a container, for example a crypto miner.
- To manage Docker remotely, use SSH: `DOCKER_HOST=ssh://user@IP`.
- Databases (3306, 5432, 6379): only on `127.0.0.1` or on Docker's internal network.

## 5. Your domain is public from the certificate on

Every HTTPS certificate is written to a **Certificate Transparency** log, and anyone can search it on [crt.sh](https://crt.sh). A "secret" subdomain protects nothing: put a password on staging and admin panels.

## 6. Extras worth doing

```
sudo apt install unattended-upgrades
sudo apt install fail2ban
```

- `unattended-upgrades`: installs security patches on its own.
- `fail2ban`: bans IPs that fail many times in a row.
- Check your server **from another machine**: `nmap -Pn YOUR_SERVER_IP`. Only 22, 80 and 443 should show up.

## The checklist

1. SSH keys, password login off.
2. No root login over SSH.
3. UFW with OpenSSH, web and `default deny`.
4. `.env` outside `/var/www`.
5. Docker published on `127.0.0.1` and port 2375 closed.
6. Automatic updates, fail2ban and an nmap pass.

## Sources

- [Sophos: Cybercriminals attack cloud server honeypot within 52 seconds](https://www.sophos.com/en-us/press/press-releases/2019/04/cybercriminals-attack-cloud-server-honeypot-within-52-seconds)
- [Unit 42: Observing Attacks Against Hundreds of Exposed Services in Public Clouds](https://unit42.paloaltonetworks.com/exposed-services-public-clouds/)
- [Docker: Packet filtering and firewalls](https://docs.docker.com/engine/network/packet-filtering-firewalls/)
- [ZMap: Fast Internet-Wide Scanning (USENIX Security 2013)](https://www.usenix.org/conference/usenixsecurity13/technical-sessions/paper/durumeric)

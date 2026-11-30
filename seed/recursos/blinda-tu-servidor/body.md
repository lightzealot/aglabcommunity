Subiste tu app a un servidor y crees que nadie lo sabe. **Los bots ya lo están probando.** Esta es la checklist del video para blindar tu VPS (Ubuntu, nginx y Docker) en una tarde.

## Por qué te encuentran tan rápido

| Dato | Fuente |
|---|---|
| El primer intento de entrar a un servidor trampa en AWS llegó a los **52 segundos** (São Paulo) | Sophos, «Exposed: Cyberattacks on Cloud Honeypots», abril de 2019 |
| El **80 %** de 320 servidores trampa con claves débiles cayó en **24 horas**; todos, en una semana | Unit 42 (Palo Alto Networks), noviembre de 2021 |
| ZMap recorre **todo IPv4** (unos 4.294 millones de direcciones) en **menos de 45 minutos** | Paper de ZMap, USENIX Security 2013 |

Tu servidor no necesita ser famoso: basta con que conteste.

## 1. Entra con llaves SSH, no con contraseña

En **tu computador**, crea la llave y súbela al servidor:

```
ssh-keygen -t ed25519
ssh-copy-id usuario@IP_DE_TU_SERVIDOR
```

En el **servidor**, edita `/etc/ssh/sshd_config` y deja estas dos líneas:

```
PasswordAuthentication no
PermitRootLogin no
```

Reinicia el servicio:

```
sudo systemctl restart ssh
```

**Antes de cerrar la sesión**, abre otra terminal y comprueba que entras con la llave. Si no, te quedas fuera.

## 2. Abre solo los puertos que usas (UFW)

```
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw enable
sudo ufw status verbose
```

- `Nginx Full` abre el 80 y el 443; solo existe si tienes nginx instalado.
- Permite **OpenSSH antes** de `ufw enable`.
- Con `default deny`, los puertos cerrados dejan de responder con un «reset»: quedan en silencio y el bot no sabe que ahí hay alguien.

## 3. Saca el .env de la carpeta que sirves

Lo primero que piden los bots en tu web es `/.env`, donde están las contraseñas y llaves de tu app.

| Ruta | Qué es |
|---|---|
| `/var/www/mi-app/` | Lo que ve internet: aquí **no** va el `.env` |
| `/home/app/.env` | Fuera de lo público |

En nginx, bloquea los archivos ocultos dentro del bloque `server`:

```
location ~ /\.(?!well-known) { deny all; }
```

Comprueba desde fuera: `curl -I https://tu-dominio/.env` tiene que dar **403** o **404**, nunca 200.

## 4. Ojo: Docker se salta UFW

Los puertos que publicas con `docker run -p` crean reglas propias de iptables que pasan **por encima de UFW** (lo explica la documentación de Docker en «Packet filtering and firewalls»).

```
# mal: abierto a todo internet
docker run -p 8080:80 nginx

# bien: solo dentro del servidor, y nginx lo sirve
docker run -p 127.0.0.1:8080:80 nginx
```

- **Nunca expongas la API de Docker (puerto 2375).** Quien llegue ahí puede arrancar un contenedor, por ejemplo un minero de cripto.
- Para manejar Docker de lejos, usa SSH: `DOCKER_HOST=ssh://usuario@IP`.
- Bases de datos (3306, 5432, 6379): solo en `127.0.0.1` o en la red interna de Docker.

## 5. Tu dominio es público desde el certificado

Cada certificado HTTPS queda escrito en un registro de **Certificate Transparency**, y cualquiera lo busca en [crt.sh](https://crt.sh). Un subdominio «secreto» no protege nada: pon contraseña a staging y a los paneles de administración.

## 6. Extras que valen la pena

```
sudo apt install unattended-upgrades
sudo apt install fail2ban
```

- `unattended-upgrades`: instala solo los parches de seguridad.
- `fail2ban`: bloquea las IP que fallan muchas veces seguidas.
- Revisa tu servidor **desde otra máquina**: `nmap -Pn IP_DE_TU_SERVIDOR`. Solo deberían salir 22, 80 y 443.

## La checklist

1. Llaves SSH y contraseña apagada.
2. Root sin acceso por SSH.
3. UFW con OpenSSH, web y `default deny`.
4. `.env` fuera de `/var/www`.
5. Docker publicado en `127.0.0.1` y sin el 2375 abierto.
6. Actualizaciones automáticas, fail2ban y una pasada de nmap.

## Fuentes

- [Sophos: Cybercriminals attack cloud server honeypot within 52 seconds](https://www.sophos.com/en-us/press/press-releases/2019/04/cybercriminals-attack-cloud-server-honeypot-within-52-seconds)
- [Unit 42: Observing Attacks Against Hundreds of Exposed Services in Public Clouds](https://unit42.paloaltonetworks.com/exposed-services-public-clouds/)
- [Docker: Packet filtering and firewalls](https://docs.docker.com/engine/network/packet-filtering-firewalls/)
- [ZMap: Fast Internet-Wide Scanning (USENIX Security 2013)](https://www.usenix.org/conference/usenixsecurity13/technical-sessions/paper/durumeric)

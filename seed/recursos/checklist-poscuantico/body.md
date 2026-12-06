El 2 de diciembre de 2026 la **NSA** pidió acelerar el paso a la **criptografía poscuántica** después de que empresas de IA le revelaran descubrimientos que afectan a cifrados que usamos hoy, sin decir cuáles. El mismo día, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI y Oracle firmaron una declaración de apoyo. Esta guía te explica qué pasó, qué está en riesgo de verdad y qué hacer hoy para blindar tu banco, tus mensajes y tus contraseñas.

## Qué pasó (y qué no)

- **2 dic 2026 · NSA:** pidió a los dueños y proveedores de sistemas de seguridad nacional «acelerar de inmediato» la transición a criptografía poscuántica.
- **Declaración conjunta ONCD, NSA y CISA:** aclara que esos avances **no son una amenaza inmediata ni generalizada**.
- **Declaración de las empresas:** apoyan migrar a los algoritmos poscuánticos del NIST cuanto antes. La página de Anthropic hoy también lista a **Meta** entre los firmantes.
- **Matthew Prince (CEO de Cloudflare):** «Do not ignore this». Y a la pregunta de qué estaba en riesgo: «Assume anything that uses RSA or Elliptic Curve cryptography».
- **Lo que nadie ha probado:** que RSA esté roto. Las agencias no nombraron algoritmos.

**Ojo:** la demostración de la hipótesis de Riemann que se atribuye a Claude (20 nov 2026) está certificada en Lean, pero los matemáticos independientes todavía la están revisando.

## Por qué te afecta aunque no haya amenaza inmediata

El problema de fondo se llama **«guarda ahora, descifra después»**: alguien puede copiar hoy tus datos cifrados y guardarlos, para abrirlos cuando la tecnología lo permita. Si un dato tiene que seguir siendo secreto dentro de 10 años, ya está en riesgo hoy.

| Usa cifrado de clave pública (lo que preocupa) | Aguanta mejor |
|---|---|
| RSA | AES-256 (cifrado simétrico) |
| Curvas elípticas (ECC, ECDH, ECDSA) | SHA-256 y SHA-3 |
| Conexiones HTTPS viejas | ML-KEM y ML-DSA (estándares poscuánticos del NIST) |

## Checklist poscuántico en 8 pasos

1. **Actualiza todo hoy:** sistema operativo, navegador y apps. Chrome, Edge y Firefox ya usan intercambio de claves poscuántico híbrido con muchos sitios, pero solo si están al día.
2. **Mensajes sensibles por apps con cifrado poscuántico:** Signal (protocolo PQXDH) e iMessage (PQ3) ya lo incorporan. Mantén la app actualizada.
3. **Un gestor de contraseñas y una contraseña distinta por sitio.** Si una se filtra, no caen las demás.
4. **Activa llaves de acceso (passkeys) o 2FA con app**, no por SMS, en tu banco, tu correo y tus redes.
5. **Tu banco:** activa alertas de cada movimiento, revisa los dispositivos vinculados y cierra las sesiones que no reconozcas.
6. **Lo que debe durar años en secreto, cífralo tú:** escrituras, historias clínicas, contratos. Comprime con AES-256 (por ejemplo, 7-Zip) y comparte la clave por otro canal.
7. **Si tienes cripto:** no actúes por pánico, no reutilices direcciones y desconfía de cualquiera que te pida «migrar tus fondos a una billetera cuántica».
8. **Si tienes un negocio:** haz un inventario de dónde usas RSA y ECC y pregunta a tus proveedores (hosting, VPN, banco) cuándo soportan ML-KEM.

## Cuidado con las estafas

El miedo vende. Estos días van a llegar correos y mensajes que usan la noticia:

- «Tu cuenta no es segura ante la computación cuántica: verifica tus datos aquí».
- «Mueve tus bitcoins a esta billetera poscuántica».
- «Instala este parche cuántico».

Ningún banco ni agencia te va a pedir contraseñas ni frases semilla por un enlace. Entra siempre escribiendo la dirección tú mismo.

## Fechas que conviene tener en el radar

| Quién | Qué | Cuándo |
|---|---|---|
| NIST | Publicó los estándares ML-KEM, ML-DSA y SLH-DSA | Agosto de 2024 |
| NSA (CNSA 2.0) | Sistemas nuevos de seguridad nacional listos para algoritmos poscuánticos | Desde 2027 |
| Cloudflare | Adelantó su migración poscuántica completa | De 2029 a 2027 |
| Gobierno de EE. UU. | Plazo general de transición | 2035 |

## Fuentes

=> [NSA · comunicado del 2 de diciembre de 2026](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
=> [ONCD, NSA y CISA · declaración conjunta](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)
=> [Anthropic · declaración conjunta de las empresas](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
=> [Al Jazeera · las tecnológicas piden migrar](https://aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning)

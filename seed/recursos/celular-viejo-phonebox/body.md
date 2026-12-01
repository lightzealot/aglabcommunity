Tu celular viejo lleva años **dormido en un cajón**. Con **PhoneBox** (gratis y de código abierto) se queda conectado a tu PC y trabaja de **vigilante** (temperatura, memoria y gráfica en vivo), de **portero** (cierra apps congeladas con un toque), de **asistente** (te avisa cuando Claude Code termina y te deja tocar **Allow** sin ir al teclado) y de **reloj** por la noche.

## Lo que necesitas

| Qué | Detalle |
|---|---|
| Un celular **Android 5.0 o más nuevo** | Android 6 o más nuevo es lo recomendado. No hace falta que aguante la batería: queda conectado |
| Un PC con **Windows 10/11**, **Linux** o **macOS** | Ahí se instala el agente de escritorio |
| Un **cable de datos** USB (o la misma red Wi-Fi) | Por USB hace falta activar la depuración USB; por Wi-Fi no |

La app del celular **no está en ninguna tienda**: solo se baja de los releases oficiales del repositorio.

=> [Repositorio oficial de PhoneBox](https://github.com/ersinkoc/phonebox)

## 1. Instala el agente en tu PC

**Windows:** abre PowerShell (normal, no como administrador) y pega:

```
irm https://raw.githubusercontent.com/ersinkoc/phonebox/main/setup.ps1 | iex
```

**Linux o macOS:** en la terminal, con tu usuario:

```
curl -fsSL https://raw.githubusercontent.com/ersinkoc/phonebox/main/setup.sh | bash
```

El instalador baja la última versión, comprueba su firma SHA-256 y abre los ajustes en `http://127.0.0.1:8765`. En Windows el agente todavía no está firmado, así que **SmartScreen o tu antivirus pueden avisarte**. Si quieres, lee el script antes de correrlo (está en el repo).

## 2. Conecta el celular

**Por cable (recomendado):**
1. En el celular activa **Opciones de desarrollador → Depuración USB**.
2. Conéctalo al PC con un cable de datos y acepta el aviso de autorización en el celular.
3. Deja que el instalador ponga la app, o usa **Settings → General → Install the phone app**.

**Solo por Wi-Fi:**
1. Instala el APK desde el [último release](https://github.com/ersinkoc/phonebox/releases/latest).
2. En los ajustes (`http://127.0.0.1:8765`) activa **General → Wi-Fi & Tailscale → Let the phone connect without the USB cable**, pulsa **Save** y luego **Restart to apply**.
3. Elige **Pair a phone over Wi-Fi**, escanea el código QR y confirma el código de verificación.

Autoriza la depuración USB **solo en computadores de confianza**.

## 3. Dale sus tres trabajos

| Trabajo | Qué hace | Dónde se activa |
|---|---|---|
| **Vigilante** | CPU, GPU, RAM, discos, red y ping en vivo | Plantilla **System** en **Pages** |
| **Portero** | Lista las apps que más gastan; tocas una y la cierras | Widget **Processes** (solo cierra procesos de tu sesión, nunca los críticos de Windows) |
| **Asistente** | Te muestra las sesiones de Claude Code y sus permisos con **Allow** y **Deny** | **Settings → General → Claude Code permission prompts → Install hook** |

Abre `http://127.0.0.1:8765`, entra a **Pages**, elige una plantilla, arrastra los widgets y pulsa **Save**. Con **Live preview** ves los cambios con datos reales. En el celular pasas de página deslizando o con las teclas de volumen.

## 4. Pídeselo a Claude

Si usas Claude Code, puede hacer la instalación contigo. Pega esto:

```
Quiero convertir mi celular Android viejo en un panel para mi PC con PhoneBox (github.com/ersinkoc/phonebox).
Lee el README y la guía docs/SETUP.md del repositorio, dime qué comando de instalación corresponde a mi sistema
y explícame qué hace antes de correrlo. Luego guíame paso a paso para conectar el celular por USB
y activar los avisos de permisos de Claude Code en el celular.
```

## 5. El turno de noche

PhoneBox puede **bajar el brillo y quedarse como reloj** de noche, y mueve el panel unos píxeles cada pocos minutos para cuidar la pantalla. La plantilla **Nightstand** trae reloj, luna y cuidado de la batería.

## Lo que conviene saber

- **Cifras del repositorio al 30-11-2026:** licencia MIT, versión v0.10.4, 142 widgets y 30 plantillas según el README.
- El permiso de Claude Code desde el celular: si el celular no está conectado o no respondes a tiempo, **Claude te pregunta en la terminal como siempre**.
- Hay muchas copias (forks) con otras cifras; usa siempre el repositorio original de **ersinkoc**.
- Existe una app experimental para iPhone, pero no tiene versiones publicadas ni las funciones del panel de Android.

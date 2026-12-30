¿Todavía te mandas las fotos por WhatsApp para pasarlas del iPhone a tu PC? **nekodrop** es un programa **gratis y de código abierto** que hace que tu computador con Windows aparezca en el **menú AirDrop** de tu iPhone, iPad o Mac. En el iPhone **no instalas nada** y los archivos van directo de un equipo al otro.

> Fuente: README oficial de zheznanohana/nekodrop (licencia GPL-2.0), consultado el 30 de diciembre de 2026. Versión estable: **3.8.6**. Es un proyecto independiente, sin relación con Apple ni Microsoft.

=> [Descargar nekodrop 3.8.6 (GitHub oficial)](https://github.com/zheznanohana/nekodrop/releases/tag/v3.8.6)

## Antes de instalar: revisa tu tarjeta Wi-Fi

Es lo más importante, porque nekodrop usa la tarjeta Wi-Fi de tu computador. Para saber cuál tienes: clic derecho en **Inicio → Administrador de dispositivos → Adaptadores de red**.

| Nivel | Marca | Tarjetas |
|---|---|---|
| **Diamante** | Intel | AX200, AX201, AX211 |
| **Diamante** | MediaTek / AMD | MT7922 (RZ616), MT7925 (RZ717) |
| **Platino** | Intel | AX210, AX411 / Killer AX1690, AC 9560 |
| **Platino** | MediaTek | MT7902, MT7920 |
| **Oro** | Realtek | RTL8852CE, RTL8922AE |
| **Oro** | Realtek USB | RTL8832CU / RTL8852CU, RTL8851BU |
| **Plata** | Intel | BE200, BE201, BE211 |
| **Plata** | MediaTek | MT7921 (RZ608), MT7927 |
| **Plata** | Realtek | RTL8852BE, RTL8822CE, RTL8821CE |
| **Plata** | Qualcomm | WCN7850 |

- **Diamante y Platino:** AirDrop funciona sin quitarte el Wi-Fi.
- **Oro:** funciona bien, pero el Wi-Fi se pausa mientras usas AirDrop.
- **Plata:** probado, con detalles pendientes o en un solo equipo.
- Una misma tarjeta puede tener variantes con otro nivel. Confirma la tuya en la lista oficial.

=> [Ver la lista oficial de tarjetas](https://nekodrop.studiozhe.com/cards/?lang=en)

## Lo que necesitas

- **Windows 10 (versión 2004 o posterior) o Windows 11**, de 64 bits.
- Una **tarjeta Wi-Fi compatible** y el **Bluetooth encendido**.
- Un iPhone, iPad o Mac con AirDrop.

## Instálalo paso a paso

| Paso | Qué haces |
|---|---|
| 1 | Crea un **punto de restauración**: Inicio → «Crear un punto de restauración» → Crear. El programa toma el control de tu tarjeta Wi-Fi y el autor lo recomienda. |
| 2 | Descarga `nekodrop-3.8.6-setup.exe` (unos 19 MB) **solo** desde el GitHub oficial o nekodrop.studiozhe.com. |
| 3 | Ábrelo. Si Windows SmartScreen avisa, comprueba que lo bajaste del sitio oficial y pulsa **Más información → Ejecutar de todas formas**. |
| 4 | Pulsa el **gato morado** junto al reloj y activa **Allow receiving** (permitir recibir). |
| 5 | En el iPhone: Ajustes → General → AirDrop → **Todos durante 10 minutos**. |

## Del iPhone al PC

1. Abre la foto o el archivo y pulsa **Compartir → AirDrop**.
2. Elige tu computador: aparece como si fuera un Mac.
3. Acepta en el aviso de Windows.

## Del PC al iPhone

1. En Windows 11, clic derecho sobre el archivo → **Send with nekodrop**. También puedes arrastrarlo a la ventana del programa.
2. Elige tu iPhone y acepta en el teléfono.

## ¿Qué tan rápido es?

En mi prueba, en casa, un archivo de **1 GB pasó en 15 segundos**. El autor publica un máximo de **74,6 MB/s** y unos 48 MB/s con la MediaTek MT7922. Depende de tu tarjeta y del teléfono.

## Android y Xiaomi (experimental)

Actívalos en **Settings → Plugins** y luego en **Settings → Sharing & relay**.

| Sistema | Teléfonos | Estado |
|---|---|---|
| Quick Share | Pixel, Samsung y otros Android | Experimental, en la misma red Wi-Fi |
| Xiaomi Share | Xiaomi y Redmi | Experimental, probado en los dos sentidos |
| OPPO Share | OPPO, OnePlus, realme | Experimental |
| Huawei Share | Huawei | Experimental, sin probar aún con un Huawei en Windows |
| LocalSend | Cualquiera, con la app LocalSend | Experimental |

## Seguridad y qué hacer si algo falla

- **Cuidado con las copias:** el autor advierte de una página falsa que reparte virus con este nombre. Descarga solo desde los dos sitios oficiales y no pegues comandos que veas en comentarios.
- **Usa la 3.8.6 o una más nueva:** corrige un fallo que dejaba a otro equipo hacerse pasar por uno que ya habías aceptado.
- **Te quedaste sin Wi-Fi:** menú Inicio → **nekodrop - restore Windows Wi-Fi**. Devuelve la tarjeta a Windows.
- **El iPhone no ve el PC:** revisa el Bluetooth, que siga activo «Todos durante 10 minutos» y que tengas encendido Allow receiving.
- Algunos usuarios reportan fallos con iPhone que llevan **módem de Apple (serie C)**.
- En un computador del trabajo, pregunta antes a quien lo administra.

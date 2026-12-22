¿Abres Claude, escribes «hazme un video» y no sabes qué más decirle? Esta guía te lleva desde elegir el plan hasta tener tu primer video, tu página web y tu pieza lista para imprimir en 3D. No necesitas saber programar.

> Datos consultados el 22 de diciembre de 2026 en anthropic.com, claude.com y support.claude.com. Los planes, precios y funciones pueden cambiar.

=> [Abrir Claude](https://claude.ai)

## 1. Empezar de cero

**Opus 5.6** es el modelo nuevo más capaz de esta salida; **Sonnet 5.6** salió el mismo día y es el indicado para tareas repetitivas. Elige según lo que quieras hacer:

| Plan | Precio | Qué incluye |
|---|---|---|
| Free | US$ 0 | Sonnet 5.6. No incluye Opus ni 3D Builds. |
| Pro | US$ 20 al mes (US$ 17 si pagas el año) | Opus 5.6, Sonnet 5.6 y 3D Builds (beta). |
| Max | US$ 100 al mes | Lo mismo, con 5 veces el uso de Pro. |

Los precios no incluyen impuestos. Si solo quieres probar, empieza gratis con Sonnet 5.6: los prompts de video y web de esta guía también le sirven, aunque el resultado puede ser más sencillo.

**Tus primeros 5 minutos**

1. Entra a claude.ai y crea tu cuenta.
2. Abre un chat nuevo y elige el modelo en el selector: Opus 5.6 si tienes plan de pago, Sonnet 5.6 si no.
3. En **Settings > Capabilities**, activa la ejecución de código y creación de archivos (**Cloud code execution and file creation**). La necesitas para las piezas en 3D.
4. Pega uno de los prompts del capítulo 6 y cambia lo que está entre corchetes.
5. Mira el resultado y pide **un cambio a la vez**.

**La fórmula para pedir bien:** qué quieres + para quién + medidas o duración + estilo + cómo sabrá Claude que quedó bien.

### Promoción de fiestas (vence pronto)

- **Uso a mitad de costo:** en Pro, Max, Ultra, Team y Enterprise por puestos, lo que gastas cuenta la mitad hasta el **3 de enero de 2027 a las 7 p. m., hora de Bogotá**. Las cuentas personales deben haberse creado antes del 21 de diciembre.
- **Un reinicio de límites:** lo recibió la mayoría de los planes de pago que ya estaban activos antes del 21 de diciembre. Se usa en **Settings > Usage** y vence el **24 de diciembre a las 11:59 p. m., hora del Pacífico** (2:59 a. m. del 25 en Bogotá).

## 2. Videos con código

Opus 5.6 **no es un generador de video**: escribe un programa que dibuja cada fotograma. Por eso puedes corregir un color, una velocidad o un texto sin volver a empezar.

1. **Empieza corto:** una sola escena de 5 a 10 segundos.
2. **Describe la física:** «el jarabe es espeso, cae lento y se amontona antes de extenderse».
3. **Describe la cámara y la luz:** «cámara quieta, muy cerca, luz cálida desde atrás».
4. **Pide que se revise:** «mira varios fotogramas y corrige lo que no parezca real antes de entregarme».
5. **Pide el archivo:** MP4 vertical de 1080×1920. Si en tu chat no puede exportarlo, pide la animación en una página HTML y graba la pantalla, o hazlo con Claude Code en tu computador.

Una simulación realista puede tardar y gastar bastante de tu límite. Haz primero una versión en baja calidad y sube la calidad cuando te guste.

=> [Más detalle: cómo hacer videos animados con Claude](https://comunidad.andresgomez.store/recursos/videos-animados-claude)

## 3. Diseño y animaciones

El error común es pedir «una web bonita» y aceptar lo primero que sale. Haz esto:

1. **Pide cinco direcciones distintas** en la misma página, con un botón para cambiar entre ellas.
2. **Da contenido real:** nombre, productos, precios, horario y fotos.
3. **Elige una y mezcla:** «quédate con la 3, pero usa la letra de la 1».
4. **Pide las animaciones aparte:** qué se mueve, cuándo y cuánto dura.
5. **Revisa en el celular** antes de publicarla.

=> [Más detalle: mejora tus páginas web con Claude](https://comunidad.andresgomez.store/recursos/diseno-mejora-webs-claude)

## 4. Impresión 3D

**3D Builds** está en beta para Pro, Max y Ultra. Funciona mejor en la web o en la app de escritorio, y los botones están en inglés.

1. Activa **Cloud code execution and file creation** en **Settings > Capabilities**.
2. En un chat escribe «Usa 3D Builds para diseñar…» y describe el objeto. También puedes adjuntar una **foto o un boceto**.
3. Da las **medidas clave** en milímetros y di cómo lo vas a fabricar.
4. Corrige en el chat o con **Change**. Con **Measure** revisas medidas y con **Explode** ves las piezas separadas.
5. Pide una **prueba de esfuerzo**: te estima dónde se podría doblar o romper.
6. Descarga en **Share > Export**.

| Formato | Para qué |
|---|---|
| STL | Solo la forma. Lo abre casi cualquier programa de impresión. |
| 3MF | Guarda también colores y ajustes de impresión. |
| STEP | Para seguir editando en un programa CAD. |

**Ten en cuenta:** la prueba de esfuerzo es una estimación, revisa una pieza a la vez y no reemplaza una prueba real. Si el objeto carga peso o puede lastimar a alguien, pide que lo revise una persona calificada. Cada diseño gasta más límite que un chat normal.

=> [Guía oficial de 3D Builds](https://support.claude.com/en/articles/19151300)

## 5. Ejemplos

Estos los publicó Anthropic. Úsalos para saber hasta dónde puedes pedir:

| Ejemplo | Cómo se hizo | Qué puedes copiar |
|---|---|---|
| Anuncio de pancakes con jarabe | Programó desde cero el simulador del líquido y la luz | Una sola escena, muy cerca |
| Bosque que llega hasta los átomos | Todo con código, con una escala en pantalla | Un viaje continuo, sin cortes |
| Globo, leche, fósforo y palomitas | Simulaciones y programas de 3D | La cámara lenta |
| Puente en Blender | Solo con mouse y teclado, sin código | Dejar que maneje un programa por ti |
| Panadería | Cinco diseños para comparar | Pedir opciones antes de elegir |
| Unicornio que camina | 3D Builds, hecho con **Fable 5.2** | Un mecanismo sin motores |

## 6. Prompts para copiar

Son prompts propios, inspirados en esos ejemplos: Anthropic no publicó los que usó para los videos, el puente ni la panadería. Cambia lo que está entre [corchetes]. El resultado varía en cada intento.

**1. Anuncio con líquido**

```
Crea un anuncio vertical de 8 segundos (1080×1920, 30 fps) de [miel cayendo sobre una tostada]. Hazlo solo con código: programa la simulación del líquido y la luz, sin usar fotos ni videos. El líquido es espeso, cae lento y se amontona antes de extenderse. Cámara quieta, muy cerca, luz cálida desde atrás. Primero muéstrame 3 fotogramas en baja calidad. Cuando los apruebe, haz el video completo, revisa varios fotogramas y corrige lo que no parezca real.
```

**2. Viaje sin cortes**

```
Haz una animación de 15 segundos, sin cortes, que empiece en [una ciudad vista desde el aire] y se acerque hasta [un grano de café]. Muestra a un lado una escala que cambie de kilómetros a milímetros. Cada nivel debe conectar con el siguiente. Hazlo con código y entrégame una página HTML que pueda abrir y grabar.
```

**3. Cámara lenta**

```
Simula en cámara lenta [un globo de agua que se revienta]. Dura 6 segundos. Explícame primero qué fuerzas vas a simular, en 3 líneas. Después haz una versión rápida en baja calidad y espera mi visto bueno antes de hacer la final.
```

**4. Texto animado para redes**

```
Crea una animación vertical de 10 segundos con esta frase: «[tu frase]». Las palabras entran una por una, siguiendo el ritmo de una voz tranquila. Colores: [rosa, amarillo y negro]. Letra gruesa que se lea en un celular. Deja libre el 20 % de abajo para los botones de Instagram.
```

**5. Página web con cinco diseños**

```
Diseña la página de [mi panadería]. Contenido: [productos, precios, horario, dirección]. Hazme cinco direcciones visuales muy distintas entre sí, en una sola página, con un botón para cambiar entre ellas. Que ninguna parezca una plantilla. Deben funcionar en celular. Al final dime en una línea para qué cliente sirve cada una.
```

**6. Animaciones de botones**

```
Toma esta página [pega el código o adjunta el archivo] y anima solo estos tres elementos: [botón de compra, menú y tarjetas]. Cada animación dura menos de 300 milisegundos y ayuda a entender qué pasó. Respeta a quien tiene activado «reducir movimiento». No cambies los textos.
```

**7. Pieza a partir de una foto**

```
Usa 3D Builds para diseñar [un soporte para mis audífonos] a partir de la foto adjunta. Medidas: [ancho, alto y fondo en milímetros]. Lo voy a imprimir en PLA en una impresora casera de [220×220×250 mm]. Evita los soportes de impresión si puedes. Pregúntame cualquier medida que falte antes de empezar.
```

**8. Prueba de esfuerzo**

```
Haz una prueba de esfuerzo de esta pieza con [2 kg] apoyados en [la punta del gancho]. Dime dónde se podría doblar o romper, refuerza esa zona sin cambiar el diseño y compara el antes y el después. Aclara qué cosas no está midiendo la prueba.
```

**9. Juguete con mecanismo**

```
Usa 3D Builds para diseñar [un dragón con ruedas] que mueva [las alas] cuando lo empujo. Sin motores ni pilas, con los engranajes a la vista. Debe poder imprimirse en casa. Dame la lista de piezas y los pasos para armarlo.
```

**10. Convierte tu idea en un buen prompt**

```
Quiero hacer esto con Claude: [tu idea en una frase]. Hazme hasta 5 preguntas, una por una, sobre el público, el estilo, las medidas o la duración y el formato final. Con mis respuestas, escribe un prompt completo y dime qué parte es la más difícil.
```

## Si algo no sale

- **Se ve genérico:** da una referencia concreta y tres cosas que no quieres.
- **Se te acaba el límite:** pide versiones cortas en baja calidad y usa Sonnet 5.6 para textos y cambios pequeños.
- **No aparece 3D Builds:** revisa que tu plan sea Pro, Max o Ultra y que la creación de archivos esté activada.
- **La pieza no encaja:** imprime primero una prueba pequeña de la unión y ajusta la holgura.

> Fuentes: anthropic.com/claude-opus-5-6-and-sonnet-5-6, claude.com/pricing, claude.com/resources/articles/claude-3d-builds, support.claude.com (artículos 19151300 y 19096155).

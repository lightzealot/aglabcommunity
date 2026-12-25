Un estudio te cobra **US$9.680** por un video animado de un minuto (es la mediana de 61 cotizaciones). Con **Claude Code** y estos **20 repositorios gratis** puedes armar tu propio estudio. Aquí tienes los 20, para qué sirve cada uno y por dónde empezar.

> Fuentes: estrellas y licencias, API de GitHub, 25 de diciembre de 2026 (juntos suman más de 538 mil). Precio: encuesta de Yum Yum Videos para un explicativo de 60 segundos, con un rango de US$2.800 a US$27.000.

=> [Ver la encuesta de precios](https://www.yumyumvideos.com/blog/how-much-does-an-explainer-video-cost/)

## Empieza con tres

No instales los 20. Con estos tres ya cubres un video completo, tu logo y las animaciones a medida.

### 1. OpenMontage: el video completo

Describes el video, te muestra el storyboard para que lo apruebes y arma el corte final. Necesitas **Python 3.10 o superior, FFmpeg y Node.js 22**.

```
git clone https://github.com/OpenMontageInc/OpenMontage.git
cd OpenMontage
make setup
```

Abre esa carpeta en Claude Code y pídele, por ejemplo: «Haz un explicativo animado de 60 segundos sobre mi producto». En Windows sin `make`, el README trae los comandos para PowerShell.

### 2. Text-to-Lottie: tu logo se dibuja solo

```
npx skills add diffusionstudio/lottie
```

Pídele: «Anima mi logo.svg: que se dibuje el trazo y luego se rellene, 2 segundos a 60 fps». Dale siempre la duración y los fps.

### 3. GSAP Skills: animaciones que no se rompen

```
npx skills add https://github.com/greensock/gsap-skills
```

Son las oficiales. GSAP es gratis, con todos sus plugins. Pídele: «Usa las GSAP Skills y revisa por qué esta animación va a saltos».

## Los 20, y cuándo usar cada uno

### Claude y sus skills

| Repo | Úsalo para | Estrellas | Licencia |
|---|---|---|---|
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | Un video completo desde una descripción | 90,9K | AGPL-3.0 |
| [Emil Skills](https://github.com/emilkowalski/skills) | Animaciones de interfaz con buen criterio | 68,0K | MIT |
| [GSAP Skills](https://github.com/greensock/gsap-skills) | Que Claude escriba bien GSAP (oficial) | 20,4K | MIT |
| [Text-to-Lottie](https://github.com/diffusionstudio/lottie) | Animar tu logo o un ícono y exportarlo en Lottie | 5,9K | MIT |
| [Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) | Reglas de tiempo y suavizado para Claude | 5,0K | MIT |

### Texto y 2D

| Repo | Úsalo para | Estrellas | Licencia |
|---|---|---|---|
| [Manim](https://github.com/3b1b/manim) | Explicar matemáticas, gráficas y diagramas | 98,1K | MIT |
| [React Bits](https://github.com/DavidHDev/react-bits) | Textos, fondos y tarjetas animadas para web | 55,0K | propia, léela |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Videos explicativos escritos en código | 21,6K | MIT |
| [Paper Shaders](https://github.com/paper-design/shaders) | Fondos de degradado líquido | 4,3K | Apache-2.0 |
| [Friction](https://github.com/friction2d/friction) | Animar vectores en una app de escritorio, sin código | 2,2K | GPL-3.0 |

### 3D y partículas

| Repo | Úsalo para | Estrellas | Licencia |
|---|---|---|---|
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | Escenas 3D en React | 34,6K | MIT |
| [Drei](https://github.com/pmndrs/drei) | Cámaras, luces y materiales listos para esas escenas | 10,3K | MIT |
| [tsParticles](https://github.com/tsparticles/tsparticles) | Confeti, nieve y fuegos artificiales | 9,2K | MIT |
| [globe.gl](https://github.com/vasturiano/globe.gl) | Un globo terráqueo con rutas y datos | 3,3K | MIT |
| [three.quarks](https://github.com/Alchemist0823/three.quarks) | Explosiones, fuego y magia en three.js | 1,5K | MIT |

### Edición, voz y sonido

| Repo | Úsalo para | Estrellas | Licencia |
|---|---|---|---|
| [LosslessCut](https://github.com/mifi/lossless-cut) | Recortar archivos pesados sin perder calidad | 47,5K | GPL-2.0 |
| [video-use](https://github.com/browser-use/video-use) | Que Claude edite tu grabación | 32,7K | MIT |
| [Tone.js](https://github.com/Tonejs/Tone.js) | Crear música y sonidos con código | 15,2K | MIT |
| [Kokoro](https://github.com/hexgrad/kokoro) | Voz en off con un modelo abierto | 11,0K | Apache-2.0 |
| [GL Transitions](https://github.com/gl-transitions/gl-transitions) | Transiciones de video listas | 2,3K | propia, léela |

## Que Claude elija por ti

Pega esto en Claude Code y cambia la primera línea:

```
Quiero hacer este video: [describe tu video en una frase].

Esta es la lista de repositorios que puedes usar:
https://github.com/OpenMontageInc/OpenMontage
https://github.com/emilkowalski/skills
https://github.com/greensock/gsap-skills
https://github.com/diffusionstudio/lottie
https://github.com/LottieFiles/motion-design-skill
https://github.com/3b1b/manim
https://github.com/DavidHDev/react-bits
https://github.com/motion-canvas/motion-canvas
https://github.com/paper-design/shaders
https://github.com/friction2d/friction
https://github.com/pmndrs/react-three-fiber
https://github.com/pmndrs/drei
https://github.com/tsparticles/tsparticles
https://github.com/vasturiano/globe.gl
https://github.com/Alchemist0823/three.quarks
https://github.com/mifi/lossless-cut
https://github.com/browser-use/video-use
https://github.com/Tonejs/Tone.js
https://github.com/hexgrad/kokoro
https://github.com/gl-transitions/gl-transitions

1. Dime cuáles necesito de verdad para este video (máximo 3) y por qué.
2. Lee el README y la licencia de cada uno antes de instalar nada, y avísame si alguno cobra algo aparte.
3. Muéstrame los comandos y espera mi sí antes de ejecutarlos.
4. Antes de animar, enséñame un storyboard con las escenas y los tiempos.
5. Haz primero una prueba de 3 segundos. Si queda bien, termina el video.
```

## Lo que sí puede costar

- **Claude Code** necesita un plan de pago de Claude o saldo en la API.
- Los repos son gratis, pero los **modelos de video con IA** que conectes a OpenMontage se cobran aparte. Sus claves son opcionales.
- **OpenMontage es AGPL-3.0; Friction es GPL-3.0 y LosslessCut, GPL-2.0.** Si vas a modificar y distribuir ese código, revisa sus condiciones.
- **React Bits y GL Transitions** tienen condiciones propias: léelas antes de usarlos en un producto.

## Si algo no te sale

- **Falla la instalación en Windows:** el README de OpenMontage recomienda `npx --yes npm install` cuando aparece `ERR_INVALID_ARG_TYPE`.
- **Claude ignora la skill:** cierra y abre Claude Code, y nómbrala en tu pedido.
- **Se ve a plantilla:** pide primero el storyboard, dale tus colores y tu tipografía, y cambia una escena a la vez.

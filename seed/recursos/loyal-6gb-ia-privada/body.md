Cada archivo que le subes a una IA en la nube sale de tu computador. **Loyal 6GB** corre dentro de tu propia tarjeta gráfica: lo que le escribes se queda en tu máquina. Es un modelo de **27 mil millones de parámetros** basado en Qwen 3.8 de Alibaba, comprimido de 53,8 GB a **6,16 GB**, con licencia **Apache 2.0**.

> Fuente: ficha oficial de LoyalAI/loyal-6gb en Hugging Face, consultada el 24 de diciembre de 2026. Es la primera versión y sus autores siguen entrenándolo.

=> [Ver Loyal 6GB en Hugging Face](https://huggingface.co/LoyalAI/loyal-6gb)

## Cómo cabe en tan poco

Casi todos los números del modelo se guardan como **−1, 0 o +1** en lugar de números de 16 bits. Por eso ocupa 8,7 veces menos. En las pruebas que publica Loyal, superó al modelo completo en las seis:

| Qué mide | Prueba | Qwen 3.8 completo | Loyal 6GB |
|---|---|---|---|
| Seguir instrucciones | IFEval | 91,3 | **91,8** |
| Instrucciones nuevas | IFBench | 71,0 | **75,9** |
| Resolver problemas de usuarios | τ²-bench | 80,6 | **82,4** |
| Usar herramientas | BFCL v3 | 71,2 | **76,2** |
| Herramientas y memoria | BFCL v4 | 70,8 | **75,0** |
| Terminar tareas | τ³-bench | 72,8 | **84,2** |

Son cifras de la propia marca; no encontré una comprobación independiente.

## Lo que necesitas

- **Tarjeta NVIDIA con 8 GB de VRAM** o más. También se puede compilar solo para procesador, pero va más lento.
- **Unos 15 GB libres** en disco para el modelo y la compilación.
- **git**, **CMake**, un compilador de C++ (en Windows, Visual Studio Build Tools) y **CUDA Toolkit**.
- La **CLI de Hugging Face** (comando `hf`).

En Windows, corre los comandos de esta guía en **Git Bash** o en **WSL**.

## La vía fácil: que lo instale tu agente

Abre **Claude Code, Codex** o el agente que uses y pégale esto:

```
Instala el modelo Loyal 6GB en mi computador para usarlo en local:
https://huggingface.co/LoyalAI/loyal-6gb
Sigue el Quick start de su README.
1. Revisa mi sistema, mi tarjeta gráfica y cuánta VRAM libre tengo.
2. Comprueba que estén git, CMake, un compilador de C++, CUDA Toolkit y la CLI de Hugging Face. Dime qué falta y pídeme permiso antes de instalar algo.
3. Descarga el modelo y verifica el SHA-256 con el archivo SHA256SUMS.
4. Clona llama.cpp en el commit de runtime/llama-cpp-base-commit.txt, aplica el parche runtime/llama-cpp-explicit-post.patch y compila llama-server.
5. Arráncalo con --gpu-layers 99 y --ctx-size 8192, solo en 127.0.0.1. Si no cabe, baja el contexto.
6. Hazle una pregunta de prueba y dime cuánta VRAM usa y a cuántos tokens por segundo responde.
```

## Paso a paso, a mano

**1. Descarga el modelo.** Es un solo archivo de 6,16 GB, más el parche y la licencia:

```
hf download LoyalAI/loyal-6gb --local-dir loyal-6gb
```

**2. Compila llama.cpp con el parche.** Tiene que ser el commit que indica el modelo; con la versión normal de llama.cpp no carga bien:

```
git clone https://github.com/ggml-org/llama.cpp
cd llama.cpp
git checkout $(cat ../loyal-6gb/runtime/llama-cpp-base-commit.txt)
git apply ../loyal-6gb/runtime/llama-cpp-explicit-post.patch
cmake -B build -DGGML_CUDA=ON
cmake --build build --config Release -j --target llama-server
```

**3. Enciende el servidor:**

```
./build/bin/llama-server \
  --model ../loyal-6gb/loyal-6gb.gguf \
  --alias loyal \
  --ctx-size 8192 \
  --gpu-layers 99 \
  --flash-attn on \
  --jinja \
  --reasoning-format deepseek \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0 \
  --presence-penalty 1.5 \
  --host 127.0.0.1 --port 8080
```

En Windows el programa suele quedar en `build/bin/Release/llama-server.exe`.

**4. Abre** `http://127.0.0.1:8080` **en el navegador** y escríbele. Para comprobar que es local, desconecta el internet y vuelve a preguntarle.

## Si no te cabe en 8 GB

- **Baja el contexto.** El modelo admite 262.144 tokens, pero esa memoria se suma a los 6,16 GB. Empieza con `--ctx-size 8192` y súbelo poco a poco.
- **Cierra lo que use la tarjeta:** juegos, editores de video y navegadores con muchas pestañas.
- **Si aún falla,** baja `--gpu-layers` para dejar algunas capas en el procesador. Irá más lento.
- **Repite o cambia nombres:** baja `--presence-penalty` de 1.5 hacia 0.

## Cuatro usos con el prompt listo

### 1. Bandeja de entrada

```
Te voy a pegar mensajes de clientes. Sepáralos en tres grupos: quiere comprar, necesita ayuda, no es importante.
Para cada persona que quiere comprar, escribe una respuesta corta y amable con el siguiente paso.
No inventes precios ni fechas: si falta un dato, escribe [FALTA].

MENSAJES:
[pega aquí los mensajes]
```

### 2. Un mes de contenido

```
Estos son comentarios de videos de mi nicho. Agrúpalos por lo que la gente pide o no entiende, del tema más repetido al menos repetido.
Después dame 30 ideas de publicaciones. Para cada una: gancho, qué enseño y qué comentario la inspiró.

COMENTARIOS:
[pega aquí los comentarios]
```

### 3. Archivos privados

```
Lee este contrato y respóndeme en lenguaje sencillo:
1. Qué me obliga a hacer y en qué fechas.
2. Qué pasa si alguna parte incumple.
3. Qué cláusulas debería revisar con un abogado y por qué.
Cita el texto exacto de cada cláusula que menciones.

CONTRATO:
[pega aquí el texto]
```

### 4. Atención de noche

```
Eres el asistente de atención de [negocio]. Responde solo con la información de abajo.
Si la respuesta no está, di: «Lo reviso con el equipo y te escribo mañana», y resume el caso en una línea para mí.

INFORMACIÓN DEL NEGOCIO:
[horarios, envíos, cambios, preguntas frecuentes]
```

## Lo que debes saber antes de usarlo en un negocio

- **No lee tu correo solo.** Para que revise la bandeja, busque pedidos o abra tickets hay que conectarle herramientas. El servidor ofrece una API compatible con la de OpenAI en `http://127.0.0.1:8080/v1` y admite llamadas a herramientas.
- **Déjalo en 127.0.0.1.** Así solo responde a tu equipo. Si lo abres a la red de una oficina, ponle contraseña y acceso controlado.
- **Local no significa cumplimiento automático.** Un despacho o una clínica sigue teniendo que cumplir sus normas de datos: cifrado, permisos y copias de seguridad.
- **Revisa lo que escribe** antes de enviarlo a un cliente. Como cualquier IA, se puede equivocar.
- **Comprueba la descarga** con el SHA-256 oficial: `fd6c4ab8bad7bd626b70c14fe139818b2501c54ced96130672afc01aed8ec079`.

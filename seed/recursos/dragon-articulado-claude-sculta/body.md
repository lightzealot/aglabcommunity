¿Quieres imprimir algo en 3D y no sabes modelar? Con **Claude Code** y **Sculta**, un motor 3D gratis y de código abierto hecho para agentes de IA, le pides el objeto en lenguaje normal y te entrega el archivo para tu impresora. Este es el dragón articulado del reel, con el prompt, los pasos y los archivos.

## Qué te llevas

- El prompt para pedir el dragón.
- `dragon.3mf`: el modelo exportado por Sculta, listo para abrir en tu laminador.
- `dragon.sculta`: el código del modelo, para que cambies medidas o piezas.
- La guía en PDF.

## Lo que necesitas

- **Claude Code** (también sirve Codex, Cursor o Antigravity).
- **Node.js 18 o superior**.
- Una impresora 3D (o un servicio de impresión) y su laminador.

## Paso 1. Conecta Sculta a Claude

Abre Claude Code en la carpeta donde quieres guardar tus modelos y pega:

```
Run `curl -fsSL https://raw.githubusercontent.com/wrong-nebula/sculta/main/docs/agent-setup.md`, read all of it, and set up Sculta for me.
```

=> [Repositorio oficial de Sculta en GitHub](https://github.com/wrong-nebula/sculta)

## Paso 2. Pide el dragón

```
Con Sculta, hazme un dragón articulado para imprimir en 3D, en una sola pieza que salga ya armada (print-in-place):
- cabeza con cuernos y ojos, 7 segmentos de cuerpo y una cola en punta
- alas planas en dos de los segmentos
- uniones de pasador dentro de un anillo, con 0,4 mm de holgura entre piezas
- largo total de unos 16 cm, base plana apoyada en la cama
Evalúa en modo estricto, mide la holgura con clearance() entre cada par de segmentos y corrige lo que se toque.
Cuando todas las piezas estén cerradas (estancas) y separadas, exporta dragon.3mf y enséñame las vistas.
```

## Paso 3. Revisa antes de imprimir

| Qué revisar | Cómo se ve en el modelo del reel |
|---|---|
| Piezas | 8 piezas separadas (cabeza y 7 segmentos) |
| Mallas cerradas | Las 8 salen estancas |
| Holgura en las uniones | 0,398 mm en cada una |
| Tamaño | Unos 16 cm de largo, 7 cm de ancho con las alas |

Si Claude te entrega piezas pegadas o abiertas, pídele que corrija y vuelva a medir. En mi prueba hubo que ajustar el modelo un par de veces.

## Paso 4. Imprime

1. Abre `dragon.3mf` en tu laminador.
2. Imprímelo **acostado**, tal como viene, sin escalarlo por partes.
3. Haz primero una prueba pequeña de dos o tres segmentos: la holgura ideal cambia según tu impresora y tu filamento.
4. Al sacarlo de la cama, dobla cada unión con cuidado para soltarla.

## Cambia el dragón

```
Abre dragon.sculta y haz el dragón de 10 segmentos con alas más grandes. Mantén 0,4 mm de holgura y vuelve a exportar el 3mf.
```

## Límites

- Sculta **no envía** nada a la impresora: te entrega el archivo y tú lo laminas e imprimes.
- No he impreso este dragón en físico: la holgura y las mallas están revisadas en el software.
- Una pieza compleja puede necesitar varios intentos.
- El proyecto es muy nuevo (se publicó el 02-12-2026) y antes se llamaba **Forma**. Llevaba 17.181 estrellas el 10-12-2026.

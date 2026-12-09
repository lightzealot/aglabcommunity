Tu IA se atasca cuando le pides un modelo 3D con Blender: un programa de **953 MB**, scripts frágiles y resultados que no cierran. **Sculta** (antes se llamaba **Forma**) es un motor 3D gratis y de código abierto hecho solo para agentes de IA: pesa **unos 1,7 MB**, Claude lo maneja desde Claude Code y te entrega el modelo terminado. Aquí tienes la línea de instalación, los 3 pasos y lo que puede y no puede hacer.

## Qué es Sculta

| | Blender (sin interfaz) | Sculta |
|---|---|---|
| Tamaño | 953 MB | ~1,7 MB nativo (~0,8 MB en WASM) |
| Evaluar + exportar un GLB | 1.306,8 ms | 15,3 ms (~77× a 89× más rápido) |
| Pruebas superadas (12 modelos) | 79,1 % | 95,5 % – 100 % |
| Memoria | 223 MB | ~6 – 14 MB |
| Precio | Gratis | Gratis (licencia GPL-3.0) |

Cifras del README oficial, medidas por su autor (consultado el 08-12-2026).

Con **Claude Haiku**, el modelo más barato de Claude, la primera versión de Sculta pasaba **3 de 6** pruebas 3D; tras los arreglos de la v0.2 pasa **6 de 6**.

=> [Repositorio oficial de Sculta en GitHub](https://github.com/wrong-nebula/sculta)

## Lo que necesitas

- **Claude Code** (también sirve Codex, Cursor o Antigravity).
- **Node.js 18 o superior** si eliges la instalación sin compilar (la más rápida).

## Paso 1. Abre Claude Code

Abre la terminal en la carpeta donde quieres guardar tus modelos y escribe:

```
claude
```

## Paso 2. Pega la línea de instalación

Copia esto tal cual en Claude Code. Claude descarga la guía oficial de instalación, te hace 4 preguntas (modo de instalación, MCP o terminal, qué cliente configurar y si usas milímetros o metros) y lo deja listo:

```
Run `curl -fsSL https://raw.githubusercontent.com/wrong-nebula/sculta/main/docs/agent-setup.md`, read all of it, and set up Sculta for me.
```

Si prefieres hacerlo a mano, añade este servidor MCP a tu cliente:

```
{
  "mcpServers": {
    "sculta": {
      "command": "npx",
      "args": ["-y", "-p", "sculta-3d", "sculta-mcp"]
    }
  }
}
```

## Paso 3. Pide cualquier modelo 3D

Escríbelo en lenguaje normal. Por ejemplo:

```
Con Sculta, hazme una taza de café de 9 cm de alto con asa, revisa que sea un sólido cerrado y expórtala a taza.glb y taza.stl. Enséñame la vista previa.
```

Claude escribe el modelo, lo revisa solo (Sculta comprueba que la malla esté cerrada y sin errores) y te entrega el archivo. Formatos de salida: **.glb, .stl, .obj, .3mf, .step, .svg y .png**.

## Ideas para probar

- Piezas para imprimir en 3D: soportes, tapas, organizadores con medidas exactas en milímetros.
- Objetos para una web o un juego en .glb.
- Planos técnicos acotados en .svg de una pieza.

## Límites

- Sculta **solo modela**: no tiene editor visual ni hace rigging ni animación (su autor tiene otros motores aparte para eso).
- Las cifras de velocidad y aciertos son pruebas del propio autor.
- El proyecto cambió de nombre hace poco: si buscas «Forma», hoy aparece como **Sculta** (paquete npm `sculta-3d`).

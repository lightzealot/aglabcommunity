Le pides una app a Claude y te sale igual a todas: degradado morado, tarjetas con emoji y todo del mismo tamaño. No lo arregla «hazla más bonita», porque Claude no sabe qué cambiar. Lo arreglan **seis pedidos concretos, uno por uno**.

=> [Ver el antes y después de cada paso](https://comunidad.andresgomez.store/recursos/demos/seis-prompts-diseno-app-claude/index.html)

## Cómo usarlos

1. Abre en Claude la app que ya tienes, o adjunta su código o una captura.
2. Pega **un prompt a la vez**, en este orden. Cada uno se apoya en el anterior.
3. Mira el resultado antes de seguir. Si algo se dañó, dile qué y repite ese paso.
4. Cambia los números de ejemplo si tu app lo necesita: lo importante es que la regla se cumpla en toda la pantalla.

## 1. Jerarquía visual

**Pone primero el número que importa.** Todo pesaba igual: seis tarjetas con emoji compitiendo entre sí. Ahora se ve un solo dato grande y el resto acompaña.

```
Rediseña esta pantalla con jerarquía visual.
1. Dime cuál es el único dato que la persona viene a buscar y ponlo arriba, enorme (mínimo 4 veces el tamaño del texto normal).
2. Pasa todo lo demás a una lista secundaria, de una línea por dato.
3. Quita los emojis, los degradados morados y las tarjetas repetidas. Usa íconos de línea de un solo color.
4. Fondo blanco y un solo color de texto con dos intensidades.
No cambies los datos ni agregues funciones. Explícame en dos líneas por qué elegiste ese dato.
```

## 2. Cuadrícula de 8 puntos

**Le da aire a todo.** Los espacios eran 5, 11, 19… sin relación entre sí. Al pasar todos a múltiplos de 8, la pantalla se siente ordenada.

```
Aplica una cuadrícula de 8 puntos a toda la pantalla.
1. Cada margen, separación, alto y relleno debe ser múltiplo de 8 (8, 16, 24, 32, 48, 64). Usa 4 solo dentro de un ícono o una etiqueta.
2. Margen lateral de 24. Todas las filas de una lista con el mismo alto: 56.
3. Más espacio entre grupos distintos que entre elementos del mismo grupo.
4. Define los espacios como variables y no dejes ningún valor suelto en el código.
Al final, dame una tabla con los valores que cambiaste: antes y después.
```

## 3. Escala tipográfica

**De doce tamaños de letra a cuatro.** La pantalla usaba doce tamaños distintos. Con cuatro, cada texto tiene un papel claro.

```
Reduce la tipografía de esta pantalla a cuatro tamaños.
1. Cuenta cuántos tamaños de letra hay hoy y haz la lista.
2. Deja solo cuatro: 88 para el dato principal, 28 para títulos, 17 para el texto y 13 para notas.
3. Usa una sola familia y máximo dos pesos: normal y seminegrita.
4. La unidad que acompaña al número grande («días») va en 28 y en gris, no del mismo tamaño que el número.
5. Alinea los números de la lista a la derecha.
No cambies el contenido. Confirma al final que no quedó un quinto tamaño.
```

## 4. Imagen a pantalla completa

**Te pone frente a tu edificio.** Ordenada, pero plana. La imagen deja de ser un adorno y se vuelve el fondo: entiendes de qué va la app sin leer.

```
Convierte la imagen principal en el fondo de toda la pantalla.
1. Usa la foto o escena que adjunto (si no hay, déjame el espacio y dime qué foto necesitas) de borde a borde, también detrás de la barra de estado.
2. Deja una zona limpia de la imagen, como el cielo, detrás del dato principal.
3. Agrega un degradado suave arriba solo si el texto no se lee. Comprueba un contraste mínimo de 4.5:1.
4. Pasa los datos secundarios a un panel en la parte de abajo.
5. Marca en la imagen el punto que le importa a la persona con una etiqueta pequeña.
Mantén los cuatro tamaños de letra y la cuadrícula de 8.
```

## 5. Vidrio en capas

**Hace flotar los datos.** El panel blanco cortaba la imagen en dos. Con vidrio, la imagen sigue detrás y los datos quedan encima.

```
Convierte los paneles en vidrio, por capas.
1. Capa 1: la imagen. Capa 2: el panel. Capa 3: los botones.
2. Panel separado 16 de los bordes, esquinas de 28, fondo blanco al 50 %, desenfoque de 20 y saturación de 150 %.
3. Borde de 1 px blanco semitransparente, una línea de luz interior arriba y una sombra amplia y suave.
4. Usa el mismo material en los botones y las etiquetas.
5. No pongas vidrio sobre vidrio y verifica que el texto siga pasando 4.5:1.
Si el equipo no admite desenfoque, usa un fondo sólido casi opaco.
```

## 6. Luz ambiental

**Parece que miras tu obra de noche.** Es la misma escena con otra hora del día. La luz tiñe la imagen, el vidrio y el acento, y todo parece el mismo lugar.

```
Dale luz ambiental a la pantalla: versión de noche.
1. Usa la misma imagen y el mismo encuadre, al anochecer: cielo violeta con naranja en el horizonte y ventanas encendidas.
2. Vidrio oscuro teñido con el color del cielo, no gris ni negro puro.
3. Un solo color de acento, tomado de las luces de la imagen (ámbar), para la barra de progreso, con un brillo suave.
4. Texto en blanco; las notas, en blanco al 70 %.
5. Cambia entre día y noche según la hora local, con una transición de 600 ms.
No cambies posiciones ni tamaños: solo la luz.
```

## Revisa antes de publicar

- Se entiende el dato principal en un segundo.
- Todos los espacios son múltiplos de 8.
- Hay cuatro tamaños de letra, no más.
- El texto se lee sobre la imagen (contraste mínimo de 4.5:1).
- Un solo color de acento.

> La app «Torre Nogal» y sus datos son un ejemplo inventado para esta guía. El resultado cambia según tu app, el modelo y la imagen que uses. El umbral de contraste 4.5:1 es el del nivel AA de las pautas WCAG para texto normal.

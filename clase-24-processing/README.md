# Clase 24 - Ejercicios en p5.js

Este proyecto contiene los ejercicios realizados en la clase 24, pasados de Processing a p5.js.

Cada ejercicio está en su propia carpeta y se abre desde su propio `index.html`.

## Ejercicio 1

Rectángulo con transición de colores RGB.

Un rectángulo aparece en el centro del canvas y cambia de color de forma progresiva. El color pasa de rojo a verde, de verde a azul y de azul a rojo, usando `if` y una variable `bandera`.

## Ejercicio 2

Línea que gira como una aguja de reloj utilizando `sin()` y `cos()`.

La línea sale desde el centro del canvas y se mueve en círculo. En cada frame se calcula una nueva posición con el ángulo, que va aumentando de a poco.

## Ejercicio 3

Línea que gira y pinta la pantalla utilizando diferentes colores RGB.

Es una modificación del ejercicio 2. La línea sigue girando, pero no se borra el fondo en `draw()`, así que las líneas anteriores quedan dibujadas. El color de la línea cambia con la misma transición RGB del ejercicio 1.

## Ejercicio 4

Movimiento de una imagen utilizando W, A, S y D.

Se carga una imagen con `loadImage()` y se mueve con `keyIsDown()`.

- W: arriba
- A: izquierda
- S: abajo
- D: derecha

La imagen de ejemplo está en `ejercicio4/imagen.png`. Si se quiere usar otra, hay que reemplazar ese archivo manteniendo el mismo nombre.

## Ejercicio 5

Movimiento independiente de tres imágenes utilizando diferentes controles.

Cada imagen se mueve con su propio grupo de teclas. Se pueden mover al mismo tiempo si se mantienen presionadas varias teclas.

- Imagen 1: W, A, S, D
- Imagen 2: I, J, K, L
- Imagen 3: flechas del teclado

Las imágenes de ejemplo están en `ejercicio5/` con los nombres `imagen1.png`, `imagen2.png` e `imagen3.png`. Si se quiere usar otras, hay que reemplazar esos archivos manteniendo los mismos nombres.

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir el `index.html` del ejercicio que se quiera ver, por ejemplo `ejercicio1/index.html`.
3. Para los ejercicios 4 y 5, colocar las imágenes correspondientes en las carpetas indicadas.

Los ejercicios 1, 2 y 3 funcionan abriendo el HTML directamente en el navegador.

Para los ejercicios 4 y 5, si las imágenes no aparecen, abrir el proyecto con Live Server (Visual Studio Code) o con un servidor local. Algunos navegadores bloquean `loadImage()` cuando el archivo se abre con doble clic.

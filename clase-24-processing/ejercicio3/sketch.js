//variables
let x = 200;
let y = 100;
let angulo = 0;

let r = 255;
let g = 0;
let b = 0;

let bandera = 0;

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
  background(220);
}

//dibuja el fondo y la linea
function draw() {
  //dibuja la linea
  stroke(r, g, b);

  //calcula la posicion de la linea
  x = 200 + cos(angulo) * 200;
  y = 200 + sin(angulo) * 200;

  //dibuja la linea
  line(200, 200, x, y);

  //incrementa el angulo
  angulo = angulo + 0.01;

  //si la bandera es 0, cambia el color de la linea
  if (bandera == 0) {
    if (r > 0) {
      r = r - 2.125;
      g = g + 2.125;
    }

    if (r <= 0) {
      bandera = 1;
    }
  }

  //si la bandera es 1, cambia el color de la linea
  if (bandera == 1) {
    //si el verde es mayor a 0, cambia el color de la linea
    if (g > 0) {
      g = g - 2.125;
      b = b + 2.125;
    }

    if (g <= 0) {
      bandera = 2;
    }
  }

  //si la bandera es 2, cambia el color de la linea
  if (bandera == 2) {
    //si el azul es mayor a 0, cambia el color de la linea
    if (b > 0) {
      b = b - 2.125;
      r = r + 2.125;
    }

    if (b <= 0) {
      bandera = 0;
    }
  }
}

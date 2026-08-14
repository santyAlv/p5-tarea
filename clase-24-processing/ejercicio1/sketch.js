//variables
let r = 255;
let g = 0;
let b = 0;

let bandera = 0;

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja el fondo y el rectangulo
function draw() {
  background(220);

  //dibuja el rectangulo
  fill(r, g, b);
  stroke(0);
  rect(100, 100, 200, 200);

  //si la bandera es 0, cambia el color del rectangulo
  if (bandera == 0) {
    if (r > 0) {
      r = r - 2.125;
      g = g + 2.125;
    }

    //si el rojo es menor o igual a 0, cambia la bandera a 1
    if (r <= 0) {
      bandera = 1;
    }
  }

  //si la bandera es 1, cambia el color del rectangulo
  if (bandera == 1) {
    if (g > 0) {
      g = g - 2.125;
      b = b + 2.125;
    }

    //si el verde es menor o igual a 0, cambia la bandera a 2
    if (g <= 0) {
      bandera = 2;
    }
  }

  //si la bandera es 2, cambia el color del rectangulo
  if (bandera == 2) {
    if (b > 0) {
      b = b - 2.125;
      r = r + 2.125;
    }

    //si el azul es menor o igual a 0, cambia la bandera a 0
    if (b <= 0) {
      bandera = 0;
    }
  }
}

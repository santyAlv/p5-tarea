//variables
let x = 200;
let y = 100;
let angulo = 0;

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja el fondo y la linea
function draw() {
  background(220);

  //dibuja la linea
  line(200, 200, x, y);

  //calcula la posicion de la linea
  x = 200 + cos(angulo) * 100;
  y = 200 + sin(angulo) * 100;

  //incrementa el angulo
  angulo = angulo + 0.01;
}

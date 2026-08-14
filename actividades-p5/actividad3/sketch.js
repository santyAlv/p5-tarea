//variables
let x = 200;
let y = 50;
let velocidad = 0;
let gravedad = 0.4;
let rebote = 0.75;
let radio = 30;

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja el fondo y el circulo
function draw() {
  background(220);

  // dibujo de el piso
  stroke(0);
  line(0, 370, 400, 370);

  // dibujo del circulo
  fill(50, 120, 220);
  stroke(0);
  circle(x, y, radio * 2);

  // gravedad
  velocidad = velocidad + gravedad;
  y = y + velocidad;

  // rebota al tocar el piso
  if (y + radio > 370) {
    y = 370 - radio;
    velocidad = velocidad * -rebote;
  }
}

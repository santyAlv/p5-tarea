//variables
let imagen;
let x = 200;
let y = 200;

//preload carga la imagen
function preload() {
  imagen = loadImage("imagen.png");
}

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja el fondo y la imagen
function draw() {
  background(220);

  //dibuja la imagen
  image(imagen, x, y);

  // 87 = W (arriba)
  if (keyIsDown(87)) {
    y = y - 2;
  }

  // 83 = S (abajo)
  if (keyIsDown(83)) {
    y = y + 2;
  }

  // 65 = A (izquierda)
  if (keyIsDown(65)) {
    x = x - 2;
  }

  // 68 = D (derecha)
  if (keyIsDown(68)) {
    x = x + 2;
  }
}

//variables
let imagen1;
let imagen2;
let imagen3;

let x1 = 50;
let y1 = 50;

let x2 = 170;
let y2 = 50;

let x3 = 290;
let y3 = 50;

//preload carga las imagenes
function preload() {
  imagen1 = loadImage("imagen1.png");
  imagen2 = loadImage("imagen2.png");
  imagen3 = loadImage("imagen3.png");
}

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja el fondo y las imagenes
function draw() {
  background(220);

  //dibuja las imagenes
  image(imagen1, x1, y1);
  image(imagen2, x2, y2);
  image(imagen3, x3, y3);

  // Imagen 1
  // 87 = W (arriba)
  if (keyIsDown(87)) {
    y1 = y1 - 2;
  }

  // 83 = S (abajo)
  if (keyIsDown(83)) {
    y1 = y1 + 2;
  }

  // 65 = A (izquierda)
  if (keyIsDown(65)) {
    x1 = x1 - 2;
  }

  // 68 = D (derecha)
  if (keyIsDown(68)) {
    x1 = x1 + 2;
  }

  // Imagen 2
  // 73 = I (arriba)
  if (keyIsDown(73)) {
    y2 = y2 - 2;
  }

  // 75 = K (abajo)
  if (keyIsDown(75)) {
    y2 = y2 + 2;
  }

  // 74 = J (izquierda)
  if (keyIsDown(74)) {
    x2 = x2 - 2;
  }

  // 76 = L (derecha)
  if (keyIsDown(76)) {
    x2 = x2 + 2;
  }

  // Imagen 3
  //si se tocas la tecla UP_ARROW la imagen se mueve hacia arriba
  if (keyIsDown(UP_ARROW)) {
    y3 = y3 - 2;
  }

  //si se tocas la tecla DOWN_ARROW la imagen se mueve hacia abajo
  if (keyIsDown(DOWN_ARROW)) {
    y3 = y3 + 2;
  }

  //si se tocas la tecla LEFT_ARROW la imagen se mueve hacia la izquierda
  if (keyIsDown(LEFT_ARROW)) {
    x3 = x3 - 2;
  }

  //si se tocas la tecla RIGHT_ARROW la imagen se mueve hacia la derecha
  if (keyIsDown(RIGHT_ARROW)) {
    x3 = x3 + 2;
  }
}

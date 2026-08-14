let imagen;
let x = 200;
let y = 200;

function preload() {
  imagen = loadImage("imagen.png");
}

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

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

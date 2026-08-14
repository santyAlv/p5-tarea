let imagen;
let x = 150;
let y = 150;
let visible = true;

function preload() {
  imagen = loadImage("imagen.png");
}

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

  if (visible == true) {
    image(imagen, x, y);
  }
}

function mouseDragged() {
  if (visible == true) {
    x = mouseX - 40;
    y = mouseY - 40;
  }
}

function keyPressed() {
  // 32 = ESPACIO
  if (keyCode == 32) {
    visible = false;
  }
}

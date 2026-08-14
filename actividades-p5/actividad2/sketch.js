//variables
let imagen;
let x = 150;
let y = 150;
let visible = true;

//preload carga la imagen
function preload() {
  imagen = loadImage("imagen.png");
}

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja la imagen
function draw() {
  background(220);

  //dibuja la imagen si es visible
  if (visible == true) {
    image(imagen, x, y);
  }
}

//cuando se arrastra el mouse
function mouseDragged() {
  //mueve la imagen si es visible
  if (visible == true) {
    x = mouseX - 40;
    y = mouseY - 40;
  }
}

//cuando se presiona el espacio
function keyPressed() {
  //oculta la imagen si se presiona el espacio
  //si se presiona el espacio, la imagen se oculta
  if (keyCode == 32) {
    visible = false;
  }
}

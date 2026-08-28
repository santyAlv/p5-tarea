let imgHomero;
let x = 300;
let y = 200;
let tam = 80;
let v = 2;

let imgRos;
let tam1 = 20;

let homero;
let rosquilla;

async function setup() {
  createCanvas(400, 400);
  imageMode(CENTER);
  imgRos = await loadImage("ros.jpg");
  imgHomero = await loadImage("homerSF.png");

  homero = new simpsons(imgHomero, x, y, tam - 20, tam);
  rosquilla = new comida(imgRos, tam1);
}

function draw() {
  background(220);

  homero.mostrar();
  homero.mover();
  homero.escapar();

  rosquilla.existir();
  rosquilla.mover();
}

function keyPressed() {
  if (key === "o") {
    homero.lanzar();
  }
}

class simpsons {
  constructor(imgHomero, x1, y1, ancho, alto) {
    this.imgHomero = imgHomero;
    this.x1 = x1;
    this.y1 = y1;
    this.ancho = ancho;
    this.alto = alto;
    this.dirX = 1;
    this.dirY = 0;
  }

  mostrar() {
    image(this.imgHomero, this.x1, this.y1, this.ancho, this.alto);
  }

  mover() {
    if (key === "a") {
      this.x1 = this.x1 - v;
      this.dirX = -1;
      this.dirY = 0;
    }
    if (key === "d") {
      this.x1 = this.x1 + v;
      this.dirX = 1;
      this.dirY = 0;
    }
    if (key === "w") {
      this.y1 = this.y1 - v;
      this.dirX = 0;
      this.dirY = -1;
    }
    if (key === "s") {
      this.y1 = this.y1 + v;
      this.dirX = 0;
      this.dirY = 1;
    }
  }

  escapar() {
    if (
      mouseX > this.x1 - 25 &&
      mouseX < this.x1 + 25 &&
      mouseY > this.y1 - 25 &&
      mouseY < this.y1 + 25
    ) {
      this.x1 = random(400 - tam / 2);
      this.y1 = random(400 - tam / 2);
    }
  }

  lanzar() {
    rosquilla.tirar(this.x1, this.y1, this.dirX, this.dirY);
  }
}

class comida {
  constructor(img, tam) {
    this.img = img;
    this.tam = tam;
    this.x1 = -10;
    this.y1 = -10;
    this.vx = 0;
    this.vy = 0;
    this.activa = false;
  }

  existir() {
    if (this.activa) {
      image(this.img, this.x1, this.y1, this.tam, this.tam);
    }
  }

  tirar(x, y, dirX, dirY) {
    this.x1 = x;
    this.y1 = y;
    this.vx = dirX * v;
    this.vy = dirY * v;
    this.activa = true;
  }

  mover() {
    if (this.activa) {
      this.x1 = this.x1 + this.vx;
      this.y1 = this.y1 + this.vy;
    }
  }
}

let x = 200;
let y = 100;
let angulo = 0;

let r = 255;
let g = 0;
let b = 0;

let bandera = 0;

function setup() {
  createCanvas(400, 400);
  background(220);
}

function draw() {
  stroke(r, g, b);

  x = 200 + cos(angulo) * 200;
  y = 200 + sin(angulo) * 200;

  line(200, 200, x, y);

  angulo = angulo + 0.01;

  if (bandera == 0) {
    if (r > 0) {
      r = r - 2.125;
      g = g + 2.125;
    }

    if (r <= 0) {
      bandera = 1;
    }
  }

  if (bandera == 1) {
    if (g > 0) {
      g = g - 2.125;
      b = b + 2.125;
    }

    if (g <= 0) {
      bandera = 2;
    }
  }

  if (bandera == 2) {
    if (b > 0) {
      b = b - 2.125;
      r = r + 2.125;
    }

    if (b <= 0) {
      bandera = 0;
    }
  }
}

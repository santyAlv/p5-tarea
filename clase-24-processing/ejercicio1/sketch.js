let r = 255;
let g = 0;
let b = 0;

let bandera = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

  fill(r, g, b);
  stroke(0);
  rect(100, 100, 200, 200);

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

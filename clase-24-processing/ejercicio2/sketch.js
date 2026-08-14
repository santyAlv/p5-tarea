let x = 200;
let y = 100;
let angulo = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

  line(200, 200, x, y);

  x = 200 + cos(angulo) * 100;
  y = 200 + sin(angulo) * 100;

  angulo = angulo + 0.01;
}

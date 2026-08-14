let rCirculo = 255;
let gCirculo = 100;
let bCirculo = 100;

let rCuadrado = 100;
let gCuadrado = 255;
let bCuadrado = 100;

let rTriangulo = 100;
let gTriangulo = 100;
let bTriangulo = 255;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

  fill(rCirculo, gCirculo, bCirculo);
  stroke(0);
  circle(100, 200, 80);

  
  fill(rCuadrado, gCuadrado, bCuadrado);
  stroke(0);
  rect(160, 160, 80, 80);

  
  fill(rTriangulo, gTriangulo, bTriangulo);
  stroke(0);
  triangle(300, 160, 340, 240, 260, 240);
}

function mousePressed() {
  rCirculo = random(255);
  gCirculo = random(255);
  bCirculo = random(255);

  rCuadrado = random(255);
  gCuadrado = random(255);
  bCuadrado = random(255);

  rTriangulo = random(255);
  gTriangulo = random(255);
  bTriangulo = random(255);
}

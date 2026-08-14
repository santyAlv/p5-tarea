let tamano = 40;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

  for (let x = 0; x < width; x = x + tamano) {
    for (let y = 0; y < height; y = y + tamano) {
      stroke(80);
      noFill();
      rect(x, y, tamano, tamano);

      stroke(30, 100, 200);
      line(x, y, x + tamano, y + tamano);
      line(x + tamano, y, x, y + tamano);

      fill(200, 80, 80);
      noStroke();
      circle(x + tamano / 2, y + tamano / 2, tamano / 4);
    }
  }
}

function keyPressed() {
  // 187 o 61 = +   /   189 o 173 = -
  if (key == "+" || key == "=") {
    tamano = tamano + 5;
  }

  if (key == "-" || key == "_") {
    tamano = tamano - 5;
  }

  if (tamano < 10) {
    tamano = 10;
  }

  if (tamano > 100) {
    tamano = 100;
  }
}

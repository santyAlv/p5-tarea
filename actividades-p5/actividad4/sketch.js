//variables
let tamano = 40;

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja el fondo y los rectangulos, lineas y circulos
function draw() {
  background(220);

  //dibuja los rectangulos, lineas y circulos
  for (let x = 0; x < width; x = x + tamano) {
    for (let y = 0; y < height; y = y + tamano) {
      //dibuja el rectangulo
      stroke(80);
      noFill();
      rect(x, y, tamano, tamano);

      //dibuja la linea
      stroke(30, 100, 200);
      line(x, y, x + tamano, y + tamano);
      line(x + tamano, y, x, y + tamano);

      //dibuja el circulo
      fill(200, 80, 80);
      noStroke();
      circle(x + tamano / 2, y + tamano / 2, tamano / 4);
    }
  }
}

//cuando se presiona el + o el - aumenta o disminuye el tamaño de los rectangulos
function keyPressed() {
  //si se presiona el + aumenta el tamaño de los rectangulos
  if (key == "+") {
    tamano = tamano + 5;
  }

  //si se presiona el - disminuye el tamaño de los rectangulos
  if (key == "-") {
    tamano = tamano - 5;
  }

  //si el tamaño es menor a 10, se establece en 10
  if (tamano < 10) {
    tamano = 10;
  }

  //si el tamaño es mayor a 100, se establece en 100
  if (tamano > 100) {
    tamano = 100;
  }
}

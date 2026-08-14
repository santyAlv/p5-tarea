//variables
let xs = [];
let ys = [];
let vxs = [];
let vys = [];
let vidas = [];
let rs = [];
let gs = [];
let bs = [];

//setup crea el lienzo
function setup() {
  createCanvas(400, 400);
}

//dibuja el fondo y las partículas
function draw() {
  background(220);

  //dibuja las partículas
  for (let i = 0; i < xs.length; i = i + 1) {
    //dibuja la partícula
    fill(rs[i], gs[i], bs[i]);
    noStroke();
    circle(xs[i], ys[i], 12);

    //mueve la partícula
    xs[i] = xs[i] + vxs[i];
    ys[i] = ys[i] + vys[i];

    //disminuye la vida de la partícula
    vidas[i] = vidas[i] - 1;
  }

  // sacar las partículas que ya no tienen vida
  for (let i = xs.length - 1; i >= 0; i = i - 1) {
    if (vidas[i] <= 0) {
      xs.splice(i, 1);
      ys.splice(i, 1);
      vxs.splice(i, 1);
      vys.splice(i, 1);
      vidas.splice(i, 1);
      rs.splice(i, 1);
      gs.splice(i, 1);
      bs.splice(i, 1);
    }
  }
}

//cuando se presiona el mouse
function mousePressed() {
  // crear varias partículas en el clic
  for (let n = 0; n < 10; n = n + 1) {
    //crear varias partículas en el clic
    xs.push(mouseX);
    ys.push(mouseY);
    vxs.push(random(-3, 3));
    vys.push(random(-3, 3));
    vidas.push(random(40, 120));
    rs.push(random(255));
    gs.push(random(255));
    bs.push(random(255));
  }
}

//définit une fonction qui dessine une maison
let on = true;
function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(0);
  house(mouseX, mouseY, 100);
}

function house(x, y, l) {
  stroke(255);
  strokeWeight(2);
  noFill();
  rectMode(CENTER);
  rect(x, y, l, 2 * l);
  rect(x-l/4, y+l*3/4, l/4, 2 * l/4);
  triangle(x - l / 2, y - l, x + l / 2, y - l, x, y - 2 * l);
  strokeWeight(10)
  point(x-l/4,y+l*3/4);
}

function mousePressed(){
  if (on == true){
    on=!on;
    noLoop();
  }else{
    on =!on;
    loop();
  }
}
let character;

function setup() {
  createCanvas(500, 600);

  character = new Character();
}

function draw() {
  drawforestbackground();

character.move();
  character.display();
}
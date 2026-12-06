export default class Button {
  xPos;
  yPos;
  width;
  height;
  label;

  constructor(x, y, width, height, label) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
    this.label = label;
  }

  draw () {
    push();
    fill(0, 0, 255);
    rect(this.xPos, this.yPos, this.width, this.height, 5);
    fill(255);
    textSize(16);
    textAlign(CENTER, CENTER);
    text(this.label, this.xPos + this.width / 2, this.yPos + this.height / 2);
    pop();
  }

  isHovered() {
    if (mouseX > this.xPos && mouseX < this.xPos + this.width && mouseY > this.yPos && mouseY < this.yPos + this.height) {
      return true;
    } else {
        return false;
    }
  }
  
}

function drawForestBackground() {
  // Sky
  background(135, 206, 235);

  // Sun
  noStroke();
  fill(255, 230, 100);
  circle(420, 80, 65);

  // Distant mountains
  fill(100, 160, 150);
  triangle(0, 350, 150, 130, 300, 350);
  triangle(180, 350, 370, 150, 550, 350);

  // Forest hills
  fill(55, 145, 75);
  ellipse(100, 390, 400, 180);
  ellipse(400, 400, 450, 200);

  // Tree trunks
  fill(110, 65, 35);
  rect(35, 270, 25, 200);
  rect(435, 280, 25, 200);

  // Tree leaves
  fill(25, 120, 50);
  circle(45, 250, 120);
  circle(90, 280, 100);
  circle(440, 250, 130);
  circle(400, 280, 100);

  // Bushes
  fill(35, 155, 65);
  circle(150, 450, 90);
  circle(200, 455, 100);
  circle(330, 450, 100);
  circle(380, 455, 90);
}

function setup() {
  createCanvas(600, 400);
  frameRate(30);
}

function draw() {
  background(200);

  let moveY = sin(frameCount * 0.05) * 5;
  let handY = sin(frameCount * 0.08) * 10;
  let eyeSize = 60 + sin(frameCount * 0.1) * 8;

  let r = 80 + sin(frameCount * 0.05) * 50;
  let g = 200;
  let b = 190 + sin(frameCount * 0.05) * 50;

  // 머리카락 뒤
  fill(25, 30, 60);
  noStroke();
  arc(300, 280 + moveY, 240, 260, PI, TWO_PI);
  rect(180, 278 + moveY, 240, 200);

  // 얼굴
  fill(240, 230, 220);
  stroke(200, 180, 160);
  strokeWeight(2);
  ellipse(300, 280 + moveY, 200, 210);

  // 오른쪽 눈
  fill(r, g, b);
  ellipse(260, 275 + moveY, eyeSize, eyeSize + 5);
  fill(255);
  ellipse(260, 275 + moveY, 35, 38);

  // 왼쪽 눈
  fill(r, g, b);
  ellipse(340, 275 + moveY, eyeSize, eyeSize + 5);
  fill(255);
  ellipse(340, 275 + moveY, 35, 38);

  // 눈썹
  stroke(25, 30, 60);
  strokeWeight(4);
  line(235, 242 + moveY, 285, 238 + moveY);
  line(315, 238 + moveY, 365, 242 + moveY);

  // 입
  fill(220, 80, 80);
  noStroke();
  arc(300, 320 + moveY, 40, 30, 0, PI);

  // 앞머리
  fill(25, 30, 60);
  noStroke();
  arc(300, 227 + moveY, 210, 130, PI, TWO_PI);

  // 옷
  fill(50, 50, 60);
  rect(210, 360, 180, 150);

  // 엄지척 손
  fill(240, 230, 220);
  stroke(200, 180, 160);
  strokeWeight(2);
  ellipse(438, 330 + handY, 25, 40);
  ellipse(430, 370 + handY, 55, 65);

  // 안내 문구
  fill(0, 120);
  noStroke();
  textSize(14);
  text("Animated color, size, and movement", 20, 30);
}

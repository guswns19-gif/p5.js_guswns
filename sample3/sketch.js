let x = 0;
let mood = 0;      // 0: 기본, 1: 웃는 표정
let blink = 22;    // 눈 높이
let eyeOffsetX = 0;
let eyeOffsetY = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(200, 230, 255);

  // 자동 눈 깜빡임
  if (frameCount % 90 > 82) {
    blink = 3;
  } else {
    blink = 22;
  }

  // 키보드로 이동
  if (keyIsDown(LEFT_ARROW)) {
    x -= 3;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x += 3;
  }

  // 이동 제한
  x = constrain(x, -90, 90);

  // 목
  fill(255, 210, 170);
  noStroke();
  rect(275 + x, 290, 50, 60);

  // 몸통
  fill(50, 80, 160);
  rect(160 + x, 330, 280, 80, 10);

  // 얼굴
  fill(255, 210, 170);
  stroke(200, 150, 100);
  strokeWeight(2);
  ellipse(300 + x, 210, 180, 210);

  // 머리카락
  fill(40, 25, 10);
  noStroke();
  arc(300 + x, 130, 185, 130, PI, TWO_PI);
  rect(210 + x, 110, 180, 40);

  // 눈썹
  stroke(40, 25, 10);
  strokeWeight(3);
  if (mood == 0) {
    line(250 + x, 180, 285 + x, 175);
    line(315 + x, 175, 350 + x, 180);
  } else {
    line(250 + x, 176, 285 + x, 182);
    line(315 + x, 182, 350 + x, 176);
  }

  // 마우스 따라 눈동자 이동
  if (mouseX > 300 + x) {
    eyeOffsetX = 4;
  } else {
    eyeOffsetX = -4;
  }

  if (mouseY > 210) {
    eyeOffsetY = 3;
  } else {
    eyeOffsetY = -3;
  }

  // 눈 흰자
  fill(255);
  stroke(80);
  strokeWeight(1);
  ellipse(265 + x, 200, 35, blink);
  ellipse(335 + x, 200, 35, blink);

  // 눈동자
  fill(40, 25, 10);
  noStroke();
  if (blink > 5) {
    ellipse(265 + x + eyeOffsetX, 202 + eyeOffsetY, 16, 16);
    ellipse(335 + x + eyeOffsetX, 202 + eyeOffsetY, 16, 16);
  }

  // 안경 테
  noFill();
  stroke(30);
  strokeWeight(3);
  rect(243 + x, 188, 44, 28, 6);
  rect(313 + x, 188, 44, 28, 6);
  line(287 + x, 200, 313 + x, 200);
  line(243 + x, 197, 220 + x, 192);
  line(357 + x, 197, 380 + x, 192);

  // 코
  noFill();
  stroke(200, 140, 100);
  strokeWeight(2);
  arc(300 + x, 235, 20, 18, 0, PI);
  line(291 + x, 222, 291 + x, 235);
  line(309 + x, 222, 309 + x, 235);

  // 입
  noStroke();
  if (mood == 0) {
    fill(220, 100, 100);
    arc(300 + x, 268, 60, 28, 0, PI);
    fill(255, 210, 170);
    rect(272 + x, 254, 56, 14);
  } else {
    fill(220, 90, 110);
    arc(300 + x, 258, 70, 45, 0, PI);
  }

  // 귀
  fill(255, 210, 170);
  stroke(200, 150, 100);
  strokeWeight(2);
  ellipse(211 + x, 215, 22, 35);
  ellipse(389 + x, 215, 22, 35);

  // 마우스 클릭 시 볼터치
  if (mood == 1) {
    noStroke();
    fill(255, 150, 170, 180);
    ellipse(245 + x, 245, 26, 16);
    ellipse(355 + x, 245, 26, 16);
  }

  // 안내 문구
  fill(0);
  noStroke();
  textSize(14);
  text("LEFT / RIGHT : move", 20, 30);
  text("MOUSE CLICK : smile", 20, 50);
  text("Move mouse : eyes follow", 20, 70);
}

function mousePressed() {
  if (mood == 0) {
    mood = 1;
  } else {
    mood = 0;
  }
}

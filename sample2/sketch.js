function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(200, 230, 255);

  // 목
  fill(255, 210, 170);
  noStroke();
  rect(275, 290, 50, 60);

  // 몸통
  fill(50, 80, 160);
  rect(160, 330, 280, 80, 10);

  // 얼굴
  fill(255, 210, 170);
  stroke(200, 150, 100);
  strokeWeight(2);
  ellipse(300, 210, 180, 210);

  // 머리카락
  fill(40, 25, 10);
  noStroke();
  arc(300, 130, 185, 130, PI, TWO_PI);
  rect(210, 110, 180, 40);

  // 눈썹
  stroke(40, 25, 10);
  strokeWeight(3);
  line(250, 180, 285, 175);
  line(315, 175, 350, 180);

  // 눈 흰자
  fill(255);
  stroke(80);
  strokeWeight(1);
  ellipse(265, 200, 35, 22);
  ellipse(335, 200, 35, 22);

  // 눈동자
  fill(40, 25, 10);
  noStroke();
  ellipse(265, 202, 16, 16);
  ellipse(335, 202, 16, 16);

  // 안경 테
  noFill();
  stroke(30);
  strokeWeight(3);
  rect(243, 188, 44, 28, 6);
  rect(313, 188, 44, 28, 6);
  line(287, 200, 313, 200);
  line(243, 197, 220, 192);
  line(357, 197, 380, 192);

  // 코
  noFill();
  stroke(200, 140, 100);
  strokeWeight(2);
  arc(300, 235, 20, 18, 0, PI);
  line(291, 222, 291, 235);
  line(309, 222, 309, 235);

  // 입
  fill(220, 100, 100);
  noStroke();
  arc(300, 268, 60, 28, 0, PI);
  fill(255, 210, 170);
  rect(272, 254, 56, 14);

  // 귀
  fill(255, 210, 170);
  stroke(200, 150, 100);
  strokeWeight(2);
  ellipse(211, 215, 22, 35);
  ellipse(389, 215, 22, 35);
}

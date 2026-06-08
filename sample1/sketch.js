function setup() {
  createCanvas(600, 400);
  background(200);

  // 머리카락 (뒤)
  fill(25, 30, 60);
  noStroke();
  arc(300, 280, 240, 260, PI, TWO_PI);
  rect(180, 278, 240, 200);

  // 얼굴
  fill(240, 230, 220);
  stroke(200, 180, 160);
  strokeWeight(2);
  ellipse(300, 280, 200, 210);

  // 눈 오른쪽
  fill(80, 200, 190);
  ellipse(260, 275, 60, 65);
  fill(255);
  ellipse(260, 275, 35, 38);

  // 눈 왼쪽
  fill(80, 200, 190);
  ellipse(340, 275, 60, 65);
  fill(255);
  ellipse(340, 275, 35, 38);

  // 눈썹
  stroke(25, 30, 60);
  strokeWeight(4);
  line(235, 242, 285, 238);
  line(315, 238, 365, 242);

  // 입
  fill(220, 80, 80);
  noStroke();
  arc(300, 320, 40, 30, 0, PI);

  // 앞머리
  fill(25, 30, 60);
  noStroke();
  arc(300, 227, 210, 130, PI, TWO_PI);

  // 옷
  fill(50, 50, 60);
  rect(210, 360, 180, 150);

  // 엄지척 손
  fill(240, 230, 220);
  stroke(200, 180, 160);
  strokeWeight(2);
  ellipse(438, 330, 25, 40);
  ellipse(430, 370, 55, 65);
}

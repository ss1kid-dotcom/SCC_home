// 機器人：p5.js 座標練習
function setup(){
    let canvas = createCanvas(400, 400);
    canvas.parent("robot");   // 把畫布放進 works.html 裡名叫 robot 的盒子
}

function draw(){
   background(240); 

  stroke(0);
  strokeWeight(3);
  fill(255);
  rect(265, 110, 45, 150);

  rect(215, 220, 50, 140);

  rect(90, 110, 45 ,150);

  rect(135, 220, 50, 140);
  
  rect(135,110,130,110);

  
  circle(200, 90, 100);

  noStroke();
  fill(0);
  text(mouseX+","+mouseY, mouseX+10, mouseY)
  
}

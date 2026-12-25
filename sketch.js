let balls = [];
let gravity = 0.2;
let bounce = -0.9;

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("sketch");

  for (let i = 0; i < 12; i++) {
    balls.push(makeBall(random(40, width - 40), random(40, 200)));
  }
}

function draw() {
  clear();
  noStroke();

  for (let b of balls) {
    b.speedY = b.speedY + gravity;
    b.x = b.x + b.speedX;
    b.y = b.y + b.speedY;

    if (b.y > height - b.radius) {
      b.y = height - b.radius;
      b.speedY = b.speedY * bounce;
    }

    if (b.x < b.radius || b.x > width - b.radius) {
      b.x = constrain(b.x, b.radius, width - b.radius);
      b.speedX = b.speedX * -1;
    }

    fill(255, 200, 0, 90);
    circle(b.x, b.y, b.radius * 2);
    fill(255, 200, 0);
    circle(b.x, b.y, b.radius);
  }
}

function makeBall(x, y) {
  return {
    x: x,
    y: y,
    radius: random(10, 28),
    speedX: random(-2, 2),
    speedY: 0,
  };
}
function mousePressed() {
  for (let b of balls) {
    b.speedY = random(-11, -5);
  }
  balls.push(makeBall(mouseX, mouseY));
  if (balls.length > 40) {
    balls.shift();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

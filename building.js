// 3D 大樓：用 instance mode（實例模式）寫，
// 這樣才能和同一頁的機器人（robot.js）同時存在。
// 跟一般寫法的差別：所有 p5.js 的指令前面都要加「p.」

new p5(function (p) {
  let windows = [];
  let cols = 4;
  let rows = 8;

  p.setup = function () {
    let canvas = p.createCanvas(400, 400, p.WEBGL);
    canvas.parent("building");   // 放進 works.html 裡名叫 building 的盒子

    for (let i = 0; i < cols * rows; i++) {
      windows.push(p.random() < 0.3);
    }
  };

  p.draw = function () {
    p.background(20, 20, 40);
    p.orbitControl();

    p.rotateY(p.frameCount * 0.01);

    if (p.frameCount % 30 === 0) {
      let k = p.floor(p.random(windows.length));
      windows[k] = !windows[k];
    }

    p.lights();
    p.noStroke();

    p.fill(120);
    p.box(160, 300, 100);

    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        p.push();
        p.translate(-60 + c * 40, -126 + r * 36, 51);

        if (windows[i]) {
          p.fill(255, 200, 0);
        } else {
          p.fill(60);
        }
        p.box(24, 20, 4);

        p.pop();
        i++;
      }
    }
  };
});

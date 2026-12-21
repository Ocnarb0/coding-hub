(function () {
  "use strict";

  function widthOf(host) {
    var w = Math.floor(host.clientWidth);
    return w > 40 ? w : 320;
  }

  function mount(id, height, handlers) {
    var host = document.getElementById(id);
    if (!host || typeof p5 !== "function") return;

    new p5(function (p) {
      p.setup = function () {
        var canvas = p.createCanvas(widthOf(host), height);
        canvas.attribute("aria-label", host.getAttribute("data-label") || "Interactive sketch");
        p.frameRate(30);
        if (handlers.setup) handlers.setup(p, host);
      };

      p.draw = function () {
        if (handlers.draw) handlers.draw(p, host);
      };

      p.windowResized = function () {
        p.resizeCanvas(widthOf(host), height);
      };

      if (handlers.attach) handlers.attach(p, host);
    }, host);
  }

  mount("demo-loop", 230, {
    draw: function (p) {
      p.background(20, 32, 51);
      var pulse = 40 + p.sin(p.frameCount * 0.08) * 22;
      p.noStroke();
      p.fill(226, 91, 69);
      p.circle(p.width * 0.32, p.height * 0.55, pulse);
      p.fill(255, 248, 236);
      p.textSize(18);
      p.text("draw() has run " + p.frameCount + " times", 24, 40);
      p.textSize(15);
      p.fill(180, 198, 216);
      p.text("setup() already finished. This line repeats.", 24, 68);
    }
  });

  mount("demo-grid", 280, {
    setup: function (p) {
      p.canvas.style.cursor = "crosshair";
    },
    draw: function (p) {
      p.background(255, 250, 242);
      p.stroke(214, 196, 170);
      p.strokeWeight(1);
      for (var x = 0; x <= p.width; x += 40) p.line(x, 0, x, p.height);
      for (var y = 0; y <= p.height; y += 40) p.line(0, y, p.width, y);
      p.stroke(226, 91, 69);
      p.strokeWeight(2);
      p.line(p.mouseX, 0, p.mouseX, p.height);
      p.line(0, p.mouseY, p.width, p.mouseY);
      p.noStroke();
      p.fill(23, 35, 58);
      p.textSize(16);
      p.text("origin (0, 0) is the top-left corner", 12, 24);
      p.text("x: " + p.mouseX + "    y: " + p.mouseY, 12, 48);
      p.fill(226, 91, 69);
      p.circle(p.mouseX, p.mouseY, 10);
    }
  });

  mount("demo-shapes", 280, {
    draw: function (p) {
      var sky = p.map(p.mouseX, 0, p.width, 40, 190);
      p.background(sky, 176, 214);
      p.noStroke();
      p.fill(245, 196, 80);
      p.circle(p.constrain(p.mouseX, 30, p.width - 30), 54, 48);
      p.fill(92, 168, 96);
      p.rect(0, 210, p.width, 70);
      p.fill(232, 214, 184);
      p.rect(70, 120, 120, 90);
      p.fill(196, 92, 74);
      p.triangle(60, 120, 130, 62, 200, 120);
      p.fill(80, 120, 150);
      p.rect(88, 148, 28, 28);
      p.rect(140, 158, 28, 52);
      p.fill(23, 35, 58);
      p.textSize(16);
      p.text("Slide the sun to change the sky.", 16, 28);
    }
  });

  mount("demo-variable", 200, {
    setup: function (p) {
      p._x = 20;
    },
    draw: function (p) {
      p.background(20, 32, 51);
      p.noStroke();
      p.fill(26, 164, 156);
      p.circle(p._x, p.height / 2, 36);
      p._x = p._x + 2;
      if (p._x > p.width + 20) p._x = -20;
      p.fill(255, 248, 236);
      p.textSize(16);
      p.text("x is a variable. It is " + p._x + " right now.", 16, 32);
    }
  });

  mount("demo-if", 220, {
    draw: function (p) {
      var left = p.mouseX < p.width / 2;
      p.background(left ? 226 : 14, left ? 91 : 124, left ? 69 : 120);
      p.stroke(255, 248, 236);
      p.strokeWeight(2);
      p.line(p.width / 2, 0, p.width / 2, p.height);
      p.noStroke();
      p.fill(255, 248, 236);
      p.textSize(18);
      p.text(left ? "mouseX < width / 2  is true" : "mouseX < width / 2  is false", 16, 36);
      p.textSize(15);
      p.text("Move across the middle line.", 16, 62);
      p.fill(255, 236, 120);
      p.circle(p.mouseX, p.height * 0.65, 40);
    }
  });

  mount("demo-loops", 220, {
    draw: function (p) {
      p.background(255, 250, 242);
      var size = p.map(p.mouseX, 0, p.width, 12, 46);
      p.noStroke();
      p.fill(23, 35, 58);
      p.textSize(16);
      p.text("One for loop draws every balloon.", 16, 28);
      for (var i = 0; i < 8; i++) {
        var hue = i % 2 === 0;
        p.fill(hue ? 226 : 14, hue ? 91 : 124, hue ? 69 : 120);
        p.circle(36 + i * ((p.width - 40) / 8), 120, size);
        p.stroke(80, 60, 50);
        p.line(36 + i * ((p.width - 40) / 8), 120 + size / 2, 36 + i * ((p.width - 40) / 8), 180);
        p.noStroke();
      }
    }
  });

  mount("demo-keys", 240, {
    setup: function (p, host) {
      p._px = 80;
      p._py = 140;
      p._colors = [
        [226, 91, 69],
        [245, 196, 80],
        [26, 164, 156],
        [96, 140, 220]
      ];
      p._colorIndex = 0;
      p._over = false;
      host.tabIndex = 0;
      host.addEventListener("focusin", function () { p._over = true; });
      host.addEventListener("focusout", function () { p._over = false; });
    },
    attach: function (p) {
      p.mouseOver = function () { p._over = true; };
      p.mouseOut = function () { p._over = false; };
      p.mousePressed = function () {
        p._colorIndex = p._colorIndex + 1;
        if (p._colorIndex >= 4) p._colorIndex = 0;
      };
      p.keyPressed = function () {
        if (!p._over) return;
        if (p.keyCode === 32) {
          p._colorIndex = p._colorIndex + 1;
          if (p._colorIndex >= 4) p._colorIndex = 0;
        }
        return false;
      };
    },
    draw: function (p) {
      if (p._over) {
        if (p.keyIsDown(p.LEFT_ARROW)) p._px = p._px - 4;
        if (p.keyIsDown(p.RIGHT_ARROW)) p._px = p._px + 4;
        if (p.keyIsDown(p.UP_ARROW)) p._py = p._py - 4;
        if (p.keyIsDown(p.DOWN_ARROW)) p._py = p._py + 4;
      }
      p._px = p.constrain(p._px, 20, p.width - 20);
      p._py = p.constrain(p._py, 70, p.height - 20);
      p.background(20, 32, 51);
      var c = p._colors[p._colorIndex];
      p.noStroke();
      p.fill(c[0], c[1], c[2]);
      p.rect(p._px - 18, p._py - 18, 36, 36, 8);
      p.fill(255, 248, 236);
      p.textSize(16);
      p.text("Click the sketch, then use the arrow keys.", 16, 28);
      p.fill(180, 198, 216);
      p.text("Click or press space to change color.", 16, 52);
    }
  });

  mount("demo-bounce", 240, {
    setup: function (p) {
      p._x = 60;
      p._y = 80;
      p._vx = 3.2;
      p._vy = 2.4;
    },
    draw: function (p) {
      p.background(20, 32, 51);
      p._x = p._x + p._vx;
      p._y = p._y + p._vy;
      if (p._x < 18 || p._x > p.width - 18) p._vx = p._vx * -1;
      if (p._y < 70 || p._y > p.height - 18) p._vy = p._vy * -1;
      p.noStroke();
      p.fill(245, 196, 80);
      p.circle(p._x, p._y, 36);
      p.fill(255, 248, 236);
      p.textSize(16);
      p.text("x and y change a little every frame.", 16, 32);
    }
  });

  mount("demo-stars", 280, {
    setup: function (p) {
      p._MAX_STARS = 20;
      p._starX = [];
      p._starY = [];
      p._starSpeed = [];
      p._starAlive = [];
      p._caught = 0;
      for (var i = 0; i < p._MAX_STARS; i++) {
        p._starX[i] = p.random(p.width);
        p._starY[i] = p.random(-280, 0);
        p._starSpeed[i] = p.random(2, 5);
        p._starAlive[i] = true;
      }
    },
    attach: function (p) {
      p.mousePressed = function () {
        for (var i = 0; i < p._MAX_STARS; i++) {
          if (p._starAlive[i] === true) {
            var gap = p.dist(p.mouseX, p.mouseY, p._starX[i], p._starY[i]);
            if (gap < 14) {
              p._starAlive[i] = false;
              p._caught = p._caught + 1;
            }
          }
        }
        if (p._caught >= p._MAX_STARS) {
          p._caught = 0;
          for (var j = 0; j < p._MAX_STARS; j++) {
            p._starX[j] = p.random(p.width);
            p._starY[j] = p.random(-280, 0);
            p._starAlive[j] = true;
          }
        }
      };
    },
    draw: function (p) {
      p.background(20, 32, 51);
      p.noStroke();
      for (var i = 0; i < p._MAX_STARS; i++) {
        if (p._starAlive[i] === true) {
          p.fill(245, 196, 80);
          p.circle(p._starX[i], p._starY[i], 12);
          p._starY[i] = p._starY[i] + p._starSpeed[i];
          if (p._starY[i] > p.height) {
            p._starY[i] = 0;
            p._starX[i] = p.random(p.width);
          }
        }
      }
      p.fill(255, 248, 236);
      p.textSize(16);
      p.text("Caught: " + p._caught + " / " + p._MAX_STARS + "  ·  click a star", 12, 26);
    }
  });
})();

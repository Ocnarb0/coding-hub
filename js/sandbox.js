(function () {
  "use strict";

  var EXAMPLES = {
    starter: [
      "function setup() {",
      "  createCanvas(400, 280);",
      "}",
      "",
      "function draw() {",
      "  background(20, 32, 51);",
      "  noStroke();",
      "  fill(245, 196, 80);",
      "  let x = mouseX;",
      "  let y = mouseY;",
      "  if (x < 1) x = width / 2;",
      "  if (y < 1) y = height / 2;",
      "  circle(x, y, 48);",
      "  fill(255);",
      "  textSize(16);",
      "  text(\"Move the mouse. Then change the numbers.\", 16, 28);",
      "}"
    ].join("\n"),
    bounce: [
      "let x = 60;",
      "let y = 80;",
      "let vx = 3;",
      "let vy = 2;",
      "",
      "function setup() {",
      "  createCanvas(400, 280);",
      "}",
      "",
      "function draw() {",
      "  background(20, 32, 51);",
      "  x = x + vx;",
      "  y = y + vy;",
      "  if (x < 18 || x > width - 18) {",
      "    vx = vx * -1;",
      "  }",
      "  if (y < 18 || y > height - 18) {",
      "    vy = vy * -1;",
      "  }",
      "  noStroke();",
      "  fill(245, 196, 80);",
      "  circle(x, y, 36);",
      "}"
    ].join("\n"),
    stars: [
      "let MAX_STARS = 20;",
      "let starX = [];",
      "let starY = [];",
      "let starSpeed = [];",
      "let starAlive = [];",
      "let caught = 0;",
      "",
      "function setup() {",
      "  createCanvas(400, 280);",
      "  resetStars();",
      "}",
      "",
      "function resetStars() {",
      "  caught = 0;",
      "  for (let i = 0; i < MAX_STARS; i++) {",
      "    starX[i] = random(width);",
      "    starY[i] = random(-280, 0);",
      "    starSpeed[i] = random(2, 5);",
      "    starAlive[i] = true;",
      "  }",
      "}",
      "",
      "function draw() {",
      "  background(20, 32, 51);",
      "  noStroke();",
      "  fill(255);",
      "  textSize(16);",
      "  text(\"Caught: \" + caught, 12, 24);",
      "",
      "  for (let i = 0; i < MAX_STARS; i++) {",
      "    if (starAlive[i] == true) {",
      "      fill(245, 196, 80);",
      "      circle(starX[i], starY[i], 12);",
      "      starY[i] = starY[i] + starSpeed[i];",
      "      if (starY[i] > height) {",
      "        starY[i] = 0;",
      "        starX[i] = random(width);",
      "      }",
      "    }",
      "  }",
      "}",
      "",
      "function mousePressed() {",
      "  for (let i = 0; i < MAX_STARS; i++) {",
      "    if (starAlive[i] == true) {",
      "      let gap = dist(mouseX, mouseY, starX[i], starY[i]);",
      "      if (gap < 14) {",
      "        starAlive[i] = false;",
      "        caught = caught + 1;",
      "      }",
      "    }",
      "  }",
      "  if (caught >= MAX_STARS) {",
      "    resetStars();",
      "  }",
      "}"
    ].join("\n")
  };

  var editor = document.getElementById("sandbox-code");
  var status = document.getElementById("sandbox-status");
  var slot = document.getElementById("sandbox-slot");
  if (!editor || !slot) return;

  var starter = EXAMPLES.starter;
  editor.value = starter;

  function setStatus(message, kind) {
    if (!status) return;
    status.textContent = message;
    status.className = "sandbox-status" + (kind ? " is-" + kind : "");
  }

  function mount(code) {
    var old = document.getElementById("sandbox-frame");
    var frame = document.createElement("iframe");
    frame.id = "sandbox-frame";
    frame.className = "sandbox-frame";
    frame.title = "p5.js sketch preview";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.src = "sandbox-runner.html";
    frame.addEventListener("load", function () {
      frame.contentWindow.postMessage({ type: "run", code: code }, "*");
    });
    if (old) old.replaceWith(frame);
    else slot.appendChild(frame);
  }

  window.addEventListener("message", function (event) {
    var frame = document.getElementById("sandbox-frame");
    if (!frame || event.source !== frame.contentWindow) return;
    if (!event.data || !event.data.type) return;
    if (event.data.type === "ok") {
      setStatus("Sketch is running. Change a number and press Run again.", "ok");
    } else if (event.data.type === "error") {
      setStatus(event.data.message, "error");
    }
  });

  document.getElementById("sandbox-run").addEventListener("click", function () {
    setStatus("Running…", "");
    mount(editor.value);
  });

  document.getElementById("sandbox-reset").addEventListener("click", function () {
    editor.value = starter;
    setStatus("Starter sketch restored.", "");
    mount(editor.value);
  });

  var loaders = document.querySelectorAll("[data-example]");
  for (var i = 0; i < loaders.length; i++) {
    loaders[i].addEventListener("click", function (event) {
      var name = event.currentTarget.getAttribute("data-example");
      if (!EXAMPLES[name]) return;
      editor.value = EXAMPLES[name];
      setStatus("Loaded the " + name + " example.", "");
      mount(editor.value);
    });
  }

  editor.addEventListener("keydown", function (event) {
    if (event.key === "Tab") {
      event.preventDefault();
      var start = editor.selectionStart;
      var end = editor.selectionEnd;
      editor.value = editor.value.slice(0, start) + "  " + editor.value.slice(end);
      editor.selectionStart = editor.selectionEnd = start + 2;
    }
  });

  mount(editor.value);
})();

(function () {
  "use strict";

  var hooks = [
    "setup", "draw", "preload", "mousePressed", "mouseReleased", "mouseClicked",
    "mouseMoved", "mouseDragged", "keyPressed", "keyReleased", "keyTyped", "windowResized"
  ];

  function status(message) {
    var el = document.getElementById("status");
    if (el) el.textContent = message || "";
  }

  window.onerror = function (message) {
    status(String(message));
    parent.postMessage({ type: "error", message: String(message) }, "*");
  };

  function runUserCode(code) {
    document.querySelectorAll("canvas").forEach(function (canvas) {
      canvas.remove();
    });
    if (window._sketch && window._sketch.remove) {
      try { window._sketch.remove(); } catch (err) { /* fresh iframe next time */ }
      window._sketch = null;
    }
    var old = document.getElementById("user-script");
    if (old) old.remove();
    hooks.forEach(function (name) {
      try { delete window[name]; } catch (err) { window[name] = undefined; }
    });

    var script = document.createElement("script");
    script.id = "user-script";
    script.textContent = code;
    document.body.appendChild(script);

    if (typeof window.setup !== "function" && typeof window.draw !== "function") {
      status("Add a setup() or draw() function, then press Run.");
      parent.postMessage({ type: "error", message: "Add a setup() or draw() function." }, "*");
      return;
    }

    window._sketch = new p5();
    status("");
    parent.postMessage({ type: "ok" }, "*");
  }

  window.addEventListener("message", function (event) {
    var data = event.data;
    if (!data || data.type !== "run" || typeof data.code !== "string") return;
    try {
      runUserCode(data.code);
    } catch (err) {
      status(err.message);
      parent.postMessage({ type: "error", message: err.message }, "*");
    }
  });
})();

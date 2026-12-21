(function () {
  "use strict";

  var KEYWORDS = {
    javascript: ["let", "const", "var", "function", "if", "else", "return", "for", "while", "true", "false", "new", "null", "break", "continue"],
    cpp: ["void", "int", "float", "bool", "long", "double", "char", "const", "unsigned", "if", "else", "for", "while", "return", "true", "false", "HIGH", "LOW", "INPUT", "OUTPUT", "INPUT_PULLUP"],
    python: ["def", "if", "elif", "else", "return", "for", "while", "in", "not", "and", "or", "True", "False", "None", "import", "from", "as", "break", "continue", "pass"]
  };

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function span(className, text) {
    return '<span class="' + className + '">' + escapeHtml(text) + "</span>";
  }

  function highlight(code, lang) {
    var list = KEYWORDS[lang] || KEYWORDS.javascript;
    var words = {};
    for (var w = 0; w < list.length; w++) words[list[w]] = true;

    var html = "";
    var i = 0;
    var n = code.length;

    while (i < n) {
      if (lang !== "python" && code[i] === "/" && code[i + 1] === "/") {
        var lineEnd = code.indexOf("\n", i);
        if (lineEnd === -1) lineEnd = n;
        html += span("tok-cm", code.slice(i, lineEnd));
        i = lineEnd;
        continue;
      }

      if (lang !== "python" && code[i] === "/" && code[i + 1] === "*") {
        var blockEnd = code.indexOf("*/", i + 2);
        blockEnd = blockEnd === -1 ? n : blockEnd + 2;
        html += span("tok-cm", code.slice(i, blockEnd));
        i = blockEnd;
        continue;
      }

      if (code[i] === '"' || code[i] === "'" || code[i] === "`") {
        var quote = code[i];
        var j = i + 1;
        while (j < n) {
          if (code[j] === "\\") {
            j += 2;
            continue;
          }
          if (code[j] === quote) {
            j += 1;
            break;
          }
          if (code[j] === "\n" && quote !== "`") break;
          j += 1;
        }
        html += span("tok-str", code.slice(i, j));
        i = j;
        continue;
      }

      if (code[i] === "#") {
        var hashEnd = code.indexOf("\n", i);
        if (hashEnd === -1) hashEnd = n;
        html += span(lang === "python" ? "tok-cm" : "tok-pp", code.slice(i, hashEnd));
        i = hashEnd;
        continue;
      }

      if (code[i] >= "0" && code[i] <= "9" && (i === 0 || !/[A-Za-z0-9_]/.test(code[i - 1]))) {
        var numEnd = i + 1;
        while (numEnd < n && /[0-9.]/.test(code[numEnd])) numEnd += 1;
        html += span("tok-num", code.slice(i, numEnd));
        i = numEnd;
        continue;
      }

      if (/[A-Za-z_]/.test(code[i])) {
        var wordEnd = i + 1;
        while (wordEnd < n && /[A-Za-z0-9_]/.test(code[wordEnd])) wordEnd += 1;
        var word = code.slice(i, wordEnd);
        var look = wordEnd;
        while (look < n && (code[look] === " " || code[look] === "\t")) look += 1;
        var isCall = code[look] === "(" || code[look] === "`";
        if (words[word]) html += span("tok-kw", word);
        else if (isCall) html += span("tok-fn", word);
        else if (lang !== "python" && word[0] >= "A" && word[0] <= "Z") html += span("tok-type", word);
        else html += escapeHtml(word);
        i = wordEnd;
        continue;
      }

      html += escapeHtml(code[i]);
      i += 1;
    }

    return html;
  }

  function normalize(text) {
    return text.replace(/\r\n/g, "\n").replace(/^\n/, "").replace(/\n$/, "");
  }

  function enhanceCode() {
    var blocks = document.querySelectorAll("pre code[data-lang]");
    for (var i = 0; i < blocks.length; i++) {
      var block = blocks[i];
      var raw = normalize(block.textContent);
      block.dataset.raw = raw;
      block.innerHTML = highlight(raw, block.getAttribute("data-lang"));
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function setupCopy() {
    var buttons = document.querySelectorAll(".copy-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        var button = event.currentTarget;
        var box = button.closest(".codebox");
        var code = box ? box.querySelector("code") : null;
        var raw = code ? (code.dataset.raw || normalize(code.textContent)) : "";
        var original = button.getAttribute("data-label") || button.textContent;
        button.setAttribute("data-label", original);
        copyText(raw).then(function (ok) {
          button.textContent = ok ? "Copied!" : "Copy failed";
          button.classList.toggle("is-copied", !!ok);
          button.setAttribute("aria-label", ok ? "Copied" : "Copy failed");
          window.setTimeout(function () {
            button.textContent = original;
            button.classList.remove("is-copied");
            button.setAttribute("aria-label", "Copy code");
          }, 1600);
        });
      });
    }
  }

  function setupToggles() {
    var buttons = document.querySelectorAll(".toggle-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        var button = event.currentTarget;
        var panel = document.getElementById(button.getAttribute("aria-controls"));
        if (!panel) return;
        var willOpen = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", willOpen ? "true" : "false");
        panel.hidden = !willOpen;
        if (button.classList.contains("toggle-solution")) {
          button.textContent = willOpen ? "Hide solution" : "Show solution";
        } else {
          button.textContent = willOpen ? "Hide hint" : "Hint";
        }
      });
    }
  }

  function setupNav() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (!header || !toggle) return;
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var label = toggle.querySelector(".sr-only");
      if (label) label.textContent = open ? "Close menu" : "Open menu";
    });
    var links = header.querySelectorAll(".nav-links a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  enhanceCode();
  setupCopy();
  setupToggles();
  setupNav();
})();

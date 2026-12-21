# Coding Hub

A student site for Grade 8–9 coding classes. It is plain HTML, CSS, and JavaScript at the repository root, so GitHub Pages can host it with no build step.

## Tracks

- **p5.js / JavaScript** (`p5js.html`) — shapes, coordinates, variables, decisions, loops, keyboard and mouse, animation, and fixed-size lists. Sketches run on the page, and a sandbox lets students edit and run p5.js code.
- **Arduino / C** (`arduino.html`) — `setup` and `loop`, digital and analog pins, PWM, the Serial Monitor, buttons, a photoresistor, a potentiometer, and an HC-SR04 distance sensor. Each sketch includes a wiring guide.
- **Python** (`python.html`) — `print`, variables, `input`, `if` / `elif` / `else`, `for` and `while`, lists, and functions, plus exercises with collapsible hints and solutions.
- **MakeCode Arcade** (`makecode-mario.html`) — a step-by-step Mario-style platformer: movement, tilemap, gravity and jumping, coins and score, enemies, camera scrolling, and multiple levels. Every step shows Blocks and JavaScript.

## Run it locally

From this folder:

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/`.

The live p5.js sketches and the sandbox need a local server (or GitHub Pages). Opening the HTML files directly can block parts of the page.

## Publish with GitHub Pages

1. Push this folder to the `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** and folder **/ (root)**.
5. Save.

The site is published at `https://ocnarb0.github.io/coding-hub/`.

`.nojekyll` is included so GitHub Pages serves the files as they are.

## Third-party pieces

Live sketches use [p5.js](https://p5js.org/) v1.11.3 (LGPL-2.1). The library and license are in `js/vendor/`.

Nunito and JetBrains Mono are under the SIL Open Font License. See `fonts/`.

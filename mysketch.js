//Victor Fernel
//Rosace-p5.js
//Click:pause/resume
//Key"s":save image

let paused = false;
let rotationSpeed = 0.18;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  colorMode(HSB, 360, 100, 100, 100);
  noStroke();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  //soft background
  background(210, 10, 98);
  translate(width / 2, height / 2);

  const petals = 16;
  const layers = 6;
  const maxR = min(width, height) * 0.36;

  let rot = (frameCount * rotationSpeed) % 360;
  if (paused) rot = 0;
  rotate(rot);

  for (let L = 0; L < layers; L++) {
    push();
    let t = L / (layers - 1);

    let rBase = lerp(maxR * 0.18, maxR, t);

    //soft and slow hue shift
    let hue = (210 - t * 60 + frameCount * 0.25) % 360; //<<< lighter color motion
    let sat = lerp(28, 60, t);
    let bri = lerp(92, 76, t);
    let alpha = lerp(95, 88, t);

    fill(hue, sat, bri, alpha);

    stroke(hue, sat, bri * 0.9, alpha * 0.6);
    strokeWeight(0.6);

    for (let p = 0; p < petals; p++) {
      push();
      rotate((360 / petals) * p);

      beginShape();

      let w = rBase * 0.28;
      let h1 = rBase * 0.18;
      curveVertex(0, h1);

      //left side
      for (let a = -40; a <= 0; a += 10) {
        let u = map(a, -40, 0, 0, 1);
        let rr = rBase * (0.12 + 0.88 * (1 - Math.pow(1 - u, 2)));
        let xx = -w * (1 - Math.cos(a * 0.7));
        let yy = -rr;
        curveVertex(xx, yy);
      }

      //tip
      curveVertex(0, -rBase * 0.95);

      //right side
      for (let a = 0; a <= 40; a += 10) {
        let u = map(a, 0, 40, 0, 1);
        let rr = rBase * (0.12 + 0.88 * (1 - Math.pow(1 - u, 2)));
        let xx = w * (1 - Math.cos(a * 0.7));
        let yy = -rr;
        curveVertex(xx, yy);
      }

      curveVertex(0, h1);
      endShape(CLOSE);
      pop();
    }

    pop();
  }

  //UI text
  push();
  resetMatrix();
  noStroke();
  fill(210, 10, 30, 92);
  textSize(13);
  textAlign(LEFT, BOTTOM);
  text("Click:pause/resume • 's':save", 12, height - 12);
  pop();
}

function mousePressed() {
  paused = !paused;
}

function keyPressed() {
  if (key === "s" || key === "S") {
    saveCanvas("rosace_iim_victor_fernel", "png");
  }
}
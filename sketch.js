let balloons = [];

function setup() {
  createCanvas(400, 400); 
  background(200); 

  for (let i = 0; i < 10; i++) {
    let x = random(width);
    let y = random(height + random(0,50));
    let size = random(20, 50);
    let c = color(random(255), random(255), random(255)); // barva
    balloons.push(new Balloon(x, y, size, c, 0.6));
  }
}

function draw() {
    background(200);
    for (let i = 0; i < balloons.length; i++) {
        balloons[i].update();
        balloons[i].display();
        if (balloons[i].isOffScreen()) {
            balloons.splice(i, 1);
            i--;
        }
    }
}

function mousePressed() {
    for (let i = 0; i < balloons.length; i++) {
        if (balloons[i].isClicked(mouseX, mouseY)) {
            balloons.splice(i, 1);
            break;
        }  
    }
}
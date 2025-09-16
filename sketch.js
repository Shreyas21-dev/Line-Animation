// Position for the lines being drawn downwards
let yPos = 0;
// Position for the lines being drawn to the right
let xPos = 0;

function setup() {
  createCanvas(400, 400);
  strokeWeight(10);
  frameRate(150);
}

function draw() {
  background("purple");
  stroke("white")

  // positions
  yPos = yPos + 2; // Move downwards
  xPos = xPos + 2; // Move to the right

  // vertical lines growing from top to bottom
  line(100, 0, 100, yPos);
  line(200, 0, 200, yPos);
  line(300, 0, 300, yPos);

  //horizontal lines growing from left to right
  line(0, 100, xPos, 100);
  line(0, 200, xPos, 200);
  line(0, 300, xPos, 300);

  // Reset the positions to create a loop
  
  // If the vertical lines reach the bottom, reset them
  if (yPos > height) {
    yPos = 0;
  }
  
  // If the horizontal lines reach the right edge, reset them
  if (xPos > width) {
    xPos = 0;
  }
}
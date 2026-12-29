let p = []; // planet array
let s = []; // star array
let centerX;
let centerY;
let distance;

var NUM_STARS = 100; // number of stars in background
var BH_RADIUS = 30; // initial black hole radius

function setup() {
 createCanvas(700, 700);
 centerX = width / 2;
 centerY = height / 2;
 stroke('white');
 strokeWeight(0);

    // make a randomized star background
    for(var j = 0; j < NUM_STARS; j++){
      s.push(new Star(random(0, width), random(0, height)));
    }
}

function planetDynamics(growth){
 for(var i = 0; i < p.length; i++){

     // remove the planet is if enters the event horizon
     if(p[i].distance + (p[i].size / 2) < BH_RADIUS){
       p.splice(i, 1);
       BH_RADIUS += growth;
     }

    // otherwise display planet and its motion within frame
    else if(p[i].pos.x + p[i].size / 2 > 0 && p[i].pos.x - p[i].size / 2 < width && p[i].pos.y +
p[i].size / 2 > 0 && p[i].pos.y - p[i].size / 2 < height){
      p[i].show();
      p[i].move();
    }
  }
}

function blackHole(){
  fill(0);
  strokeWeight(1);
  circle(centerX, centerY, 2 * BH_RADIUS);
  strokeWeight(0);
}

function starBackground(){
  for(var j = 0; j < NUM_STARS; j++){
    s[j].show();
  }
}

function draw() {
 background(50);

    starBackground();

    // display planets and their properties
    planetDynamics(1);

    // display black hole
    blackHole();
}


class Planet{
 constructor(x,y){
   this.pos = createVector(x,y);
   this.acc = createVector(0,0);
   this.vel = createVector (0,0);

        this.size = random(10, 15);
        this.grav = false;
        this.traject = false;
    }

    move(){
     this.distance = dist(centerX, centerY, this.pos.x, this.pos.y);

        // simulate gravity based on inverse square law using Newtonian physics
        if(this.grav){
          this.acc = createVector(centerX - this.pos.x, centerY - this.pos.y);
          this.acc.normalize();
          this.acc.mult(10000 / (this.distance * this.distance));
        }

        // update planet position based on velocity
        this.pos.add(this.vel);

        // update planet velocity based on black hole gravity
        this.vel.add(this.acc);

        // add artificial drag to reduce slingshotting
        this.vel.mult(0.99);
    }

    show(){
     fill('lime');

        // calculate and draw initial velocity vector
        if(this.traject){
          strokeWeight(1);
          line(this.pos.x, this.pos.y, 2 * this.pos.x - mouseX, 2 * this.pos.y - mouseY);
          strokeWeight(0);
        }

        circle(this.pos.x, this.pos.y, this.size);

    }
}

// create new planet on mouse click and create initial velocity vector
function mousePressed(){
  p.push(new Planet(mouseX, mouseY));
  p[p.length - 1].traject = true;
}

// apply initial velocity vector and activate black hole gravity
function mouseReleased(){

  p[p.length - 1].vel.add(createVector((p[p.length - 1].pos.x - mouseX) / 20, (p[p.length - 1].pos.y
- mouseY) / 20));
  p[p.length - 1].grav = true;
  p[p.length - 1].traject = false;
}

class Star{
 constructor(x,y){
   this.x = x;
   this.y = y;
 }

    show(){
      strokeWeight(3);
      point(this.x, this.y);
      strokeWeight(0);
    }
}


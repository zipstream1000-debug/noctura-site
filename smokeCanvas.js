const canvas = document.getElementById("smokeCanvas");
const ctx = canvas.getContext("2d");
let width, height;
let particles = [];

function initCanvas(){
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight * 0.8; // hero height
  particles = [];
  for(let i = 0; i < 80; i++){
    particles.push(new Particle());
  }
}

class Particle {
  constructor(){
    this.reset();
  }
  reset(){
    this.x = Math.random() * width;
    this.y = height + Math.random()*200;
    this.vx = (Math.random()-0.5) * 0.5;
    this.vy = -(Math.random()*0.5 + 0.5);
    this.alpha = Math.random()*0.3 + 0.1;
    this.size = Math.random()*100 + 50;
  }
  update(){
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.0005;
    if(this.alpha <= 0){
      this.reset();
    }
  }
  draw(){
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = "#0d0d0d";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
}

function animate(){
  ctx.clearRect(0,0,width,height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

window.addEventListener("resize", initCanvas);
initCanvas();
animate();

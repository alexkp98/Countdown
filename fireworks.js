const fwCanvas = document.getElementById("fireworks");
const fwCtx = fwCanvas.getContext("2d");
let fwAnimationId = null;
let rockets = [];
let particles = [];

function resizeFireworks() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeFireworks);
resizeFireworks();

// Rocket class
class Rocket {
  constructor(x) {
    this.x = x;
    this.y = fwCanvas.height; // start from ground
    this.vx = (Math.random() - 0.5) * 2; // small horizontal drift
    this.vy = -(8 + Math.random() * 3); // strong upward velocity
    this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.15; // gravity slows it
    // explode when going down or high enough
    if (this.vy >= 0 || this.y < fwCanvas.height * 0.3) {
      this.explode();
      return false; // remove rocket
    }
    return true;
  }
  draw() {
    fwCtx.beginPath();
    fwCtx.fillStyle = this.color;
    fwCtx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    fwCtx.fill();
  }
  explode() {
    const count = 50 + Math.floor(Math.random() * 50);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(this.x, this.y, this.color));
    }
  }
}

// Particle class
class Particle {
  constructor(x, y, baseColor) {
    this.x = x;
    this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.decay = 0.015 + Math.random() * 0.02;
    this.color = baseColor;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05; // gravity
    this.alpha -= this.decay;
    return this.alpha > 0;
  }
  draw() {
    fwCtx.save();
    fwCtx.globalAlpha = this.alpha;
    fwCtx.beginPath();
    fwCtx.fillStyle = this.color;
    fwCtx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    fwCtx.fill();
    fwCtx.restore();
  }
}

function startFireworks() {
  fwCanvas.style.display = "block";

  function loop() {
    // fade previous frame for smooth trails
    fwCtx.fillStyle = "rgba(0, 0, 0, 0.25)";
    fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

    // randomly launch rockets from bottom
    if (Math.random() < 0.06) {
      const startX = fwCanvas.width * (0.2 + Math.random() * 0.6);
      rockets.push(new Rocket(startX));
    }

    rockets = rockets.filter((r) => {
      const alive = r.update();
      r.draw();
      return alive;
    });

    particles = particles.filter((p) => {
      const alive = p.update();
      p.draw();
      return alive;
    });

    fwAnimationId = requestAnimationFrame(loop);
  }

  if (!fwAnimationId) loop();
}

function stopFireworks() {
  if (fwAnimationId) {
    cancelAnimationFrame(fwAnimationId);
    fwAnimationId = null;
  }
  rockets = [];
  particles = [];
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  fwCanvas.style.display = "none";
}

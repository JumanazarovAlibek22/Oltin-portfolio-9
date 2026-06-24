/* ──────────────────────────────────────────────
   PORTFOLIO GOLD — canvas.js
   Dynamic random background canvas themes:
   1. 'space'  - Cosmic space with nebula, grid, twinkling & shooting stars
   2. 'waves'  - Undulating luxury golden 3D mesh grid reacting to mouse
   3. 'matrix' - Elegant falling streams of glowing gold digital symbols
─────────────────────────────────────────────── */

const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');

let W = 0, H = 0;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();

// Track mouse coordinates for background effects
let cmx = window.innerWidth / 2;
let cmy = window.innerHeight / 2;
document.addEventListener('mousemove', e => {
  cmx = e.clientX;
  cmy = e.clientY;
});

// Randomly choose one of the three beautiful background themes
const THEMES = ['space', 'waves', 'matrix'];
const currentTheme = THEMES[Math.floor(Math.random() * THEMES.length)];
console.log(`%c✦ Active Background Theme: ${currentTheme.toUpperCase()} ✦`, 'color: #d4a843; font-weight: bold; font-size: 14px;');

// ──────────────────────────────────────────────
// THEME 1: SPACE & STARS & GRID
// ──────────────────────────────────────────────
const ORBS = [];
const STARS = [];
const SHOOTS = [];
const SPACE_PARTICLES = [];

class Orb {
  constructor() { this.init(); }
  init() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.r  = 180 + Math.random() * 260;
    this.vx = (Math.random() - 0.5) * 0.18;
    this.vy = (Math.random() - 0.5) * 0.18;
    const pick = Math.random();
    if (pick < 0.45)      { this.cr = 212; this.cg = 140; this.cb = 40;  } // gold
    else if (pick < 0.75) { this.cr = 100; this.cg = 60;  this.cb = 200; } // purple
    else                   { this.cr = 20;  this.cg = 150; this.cb = 180; } // teal
    this.alpha = 0.08 + Math.random() * 0.10;
    this.phase = Math.random() * Math.PI * 2;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < -this.r) this.x = W + this.r;
    if (this.x > W + this.r) this.x = -this.r;
    if (this.y < -this.r) this.y = H + this.r;
    if (this.y > H + this.r) this.y = -this.r;
    this.phase += 0.005;
  }
  draw() {
    const a = this.alpha * (0.7 + 0.3 * Math.sin(this.phase));
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
    g.addColorStop(0,   `rgba(${this.cr},${this.cg},${this.cb},${a})`);
    g.addColorStop(0.5, `rgba(${this.cr},${this.cg},${this.cb},${a * 0.4})`);
    g.addColorStop(1,   `rgba(${this.cr},${this.cg},${this.cb},0)`);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }
}

class Star {
  constructor() { this.init(); }
  init() {
    this.x     = Math.random() * W;
    this.y     = Math.random() * H;
    this.size  = Math.random() * 2.0 + 0.4;
    this.alpha = Math.random() * 0.9 + 0.2;
    this.phase = Math.random() * Math.PI * 2;
    this.speed = 0.008 + Math.random() * 0.012;
    this.gold  = Math.random() > 0.70;
  }
  update() { this.phase += this.speed; }
  draw() {
    const a = this.alpha * (0.5 + 0.5 * Math.sin(this.phase));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.gold
      ? `rgba(240,201,106,${a})`
      : `rgba(220,225,255,${a * 0.7})`;
    ctx.fill();
  }
}

class ShootingStar {
  constructor() { this.reset(); }
  reset() {
    this.x     = Math.random() * W * 1.3 - W * 0.15;
    this.y     = Math.random() * H * 0.5;
    this.len   = 80 + Math.random() * 140;
    this.speed = 6 + Math.random() * 10;
    this.angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.3;
    this.alpha = 0.7 + Math.random() * 0.3;
    this.active = false;
    this.timer  = Math.random() * 300 | 0;
  }
  update() {
    if (!this.active) {
      this.timer--;
      if (this.timer <= 0) this.active = true;
      return;
    }
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.alpha -= 0.018;
    if (this.alpha <= 0 || this.x > W + 100 || this.y > H + 100) this.reset();
  }
  draw() {
    if (!this.active) return;
    const tx = this.x - Math.cos(this.angle) * this.len;
    const ty = this.y - Math.sin(this.angle) * this.len;
    const g  = ctx.createLinearGradient(tx, ty, this.x, this.y);
    g.addColorStop(0,   `rgba(212,168,67,0)`);
    g.addColorStop(0.6, `rgba(240,201,106,${this.alpha * 0.5})`);
    g.addColorStop(1,   `rgba(255,255,255,${this.alpha})`);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = g;
    ctx.lineWidth   = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
    ctx.fill();
  }
}

class SpaceParticle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.r  = 0.8 + Math.random() * 2.0;
    this.a  = 0.25 + Math.random() * 0.55;
    this.ph = Math.random() * Math.PI * 2;
    this.gold = Math.random() > 0.50;
  }
  update() {
    this.x  += this.vx;
    this.y  += this.vy;
    this.ph += 0.018;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    const a = this.a * (0.6 + 0.4 * Math.sin(this.ph));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.gold
      ? `rgba(212,168,67,${a})`
      : `rgba(180,190,255,${a * 0.45})`;
    ctx.fill();
  }
}

function drawSpaceConnections() {
  const DIST = 130;
  for (let i = 0; i < SPACE_PARTICLES.length; i++) {
    for (let j = i + 1; j < SPACE_PARTICLES.length; j++) {
      const dx = SPACE_PARTICLES[i].x - SPACE_PARTICLES[j].x;
      const dy = SPACE_PARTICLES[i].y - SPACE_PARTICLES[j].y;
      const d  = Math.sqrt(dx*dx + dy*dy);
      if (d < DIST) {
        const a = 0.22 * (1 - d / DIST);
        ctx.beginPath();
        ctx.moveTo(SPACE_PARTICLES[i].x, SPACE_PARTICLES[i].y);
        ctx.lineTo(SPACE_PARTICLES[j].x, SPACE_PARTICLES[j].y);
        ctx.strokeStyle = `rgba(212,168,67,${a})`;
        ctx.lineWidth   = 0.75;
        ctx.stroke();
      }
    }
  }
}

function drawSpaceGrid(t) {
  const COLS = 14, speed = 0.00018;
  const vp   = { x: W / 2, y: H * 0.55 };
  const gridAlpha = 0.045;

  ctx.save();
  ctx.strokeStyle = `rgba(212,168,67,${gridAlpha})`;
  ctx.lineWidth   = 0.5;

  const lineCount = 18;
  for (let i = 0; i < lineCount; i++) {
    let prog = ((i / lineCount) + t * speed * 400) % 1;
    prog = Math.pow(prog, 2);
    const y    = vp.y + (H - vp.y) * prog;
    const span = (W * 0.7) * prog;
    const a    = gridAlpha * prog;
    ctx.beginPath();
    ctx.moveTo(vp.x - span, y);
    ctx.lineTo(vp.x + span, y);
    ctx.strokeStyle = `rgba(212,168,67,${a})`;
    ctx.stroke();
  }

  for (let c = 0; c <= COLS; c++) {
    const xFar   = vp.x + (c / COLS - 0.5) * W * 0.7;
    const xNear  = vp.x + (c / COLS - 0.5) * W * 3.5;
    ctx.beginPath();
    ctx.moveTo(xFar,  vp.y);
    ctx.lineTo(xNear, H);
    ctx.strokeStyle = `rgba(212,168,67,${gridAlpha * 0.7})`;
    ctx.stroke();
  }
  ctx.restore();
}

function drawMouseGlow() {
  const g = ctx.createRadialGradient(cmx, cmy, 0, cmx, cmy, 200);
  g.addColorStop(0,   'rgba(212,168,67,0.16)');
  g.addColorStop(0.5, 'rgba(212,168,67,0.06)');
  g.addColorStop(1,   'rgba(212,168,67,0)');
  ctx.beginPath();
  ctx.arc(cmx, cmy, 200, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
}

// ──────────────────────────────────────────────
// THEME 2: GOLDEN WAVES
// ──────────────────────────────────────────────
const wavePoints = [];
let gridRows = 22;
let gridCols = 22;

function initWaves() {
  wavePoints.length = 0;
  gridCols = W > 1000 ? 24 : 16;
  gridRows = H > 800 ? 24 : 16;

  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      wavePoints.push({
        col: c,
        row: r,
        baseX: (c / (gridCols - 1)) * W,
        baseY: (r / (gridRows - 1)) * H,
        phase: (c * 0.18) + (r * 0.18)
      });
    }
  }
}

function drawWaves(t) {
  const pts = [];
  wavePoints.forEach(p => {
    const dx = p.baseX - cmx;
    const dy = p.baseY - cmy;
    const dist = Math.sqrt(dx*dx + dy*dy);
    
    const waveOffset = Math.sin(t * 0.0015 + p.phase - dist * 0.0035) * 22;
    const force = Math.max(0, 150 - dist) * 0.18;
    const angle = Math.atan2(dy, dx);
    
    pts.push({
      x: p.baseX + Math.cos(angle) * force,
      y: p.baseY + waveOffset + Math.sin(angle) * force,
      dist: dist
    });
  });

  ctx.lineWidth = 0.45;
  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      const idx = r * gridCols + c;
      const p = pts[idx];
      if (!p) continue;
      
      const alpha = Math.max(0.04, 0.32 - (p.dist / (W * 0.85)));
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 168, 67, ${alpha * 3.5})`;
      ctx.fill();
      
      if (c < gridCols - 1) {
        const pRight = pts[idx + 1];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(pRight.x, pRight.y);
        ctx.strokeStyle = `rgba(212, 168, 67, ${alpha * 0.8})`;
        ctx.stroke();
      }
      if (r < gridRows - 1) {
        const pBottom = pts[idx + gridCols];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(pBottom.x, pBottom.y);
        ctx.strokeStyle = `rgba(212, 168, 67, ${alpha * 0.8})`;
        ctx.stroke();
      }
    }
  }
}

// ──────────────────────────────────────────────
// THEME 3: GOLDEN DIGITAL MATRIX
// ──────────────────────────────────────────────
const matrixColumns = [];
const matrixFontSize = 14;

function initMatrix() {
  matrixColumns.length = 0;
  const colsCount = Math.floor(W / matrixFontSize) + 1;
  for (let i = 0; i < colsCount; i++) {
    matrixColumns.push({
      x: i * matrixFontSize,
      y: Math.random() * -H * 1.5,
      speed: 1.2 + Math.random() * 2.5,
      chars: Array.from({ length: 12 + Math.floor(Math.random() * 15) }, () => 
        String.fromCharCode(0x30A0 + Math.random() * 96)
      )
    });
  }
}

function drawMatrix() {
  ctx.font = `600 ${matrixFontSize}px monospace`;
  
  matrixColumns.forEach(col => {
    col.chars.forEach((char, idx) => {
      const charY = col.y - (idx * matrixFontSize);
      if (charY < -20 || charY > H + 20) return;
      
      const opacity = 1 - (idx / col.chars.length);
      
      if (idx === 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      } else {
        ctx.fillStyle = `rgba(212, 168, 67, ${opacity * 0.85})`;
      }
      
      ctx.fillText(char, col.x, charY);
    });
    
    col.y += col.speed;
    
    if (col.y - (col.chars.length * matrixFontSize) > H) {
      col.y = -50;
      col.speed = 1.2 + Math.random() * 2.5;
    }
    
    if (Math.random() > 0.96) {
      const randIdx = Math.floor(Math.random() * col.chars.length);
      col.chars[randIdx] = String.fromCharCode(0x30A0 + Math.random() * 96);
    }
  });
}

// ──────────────────────────────────────────────
// INITIALIZE ACTIVE THEME
// ──────────────────────────────────────────────
function initTheme() {
  if (currentTheme === 'space') {
    ORBS.length = 0;
    STARS.length = 0;
    SHOOTS.length = 0;
    SPACE_PARTICLES.length = 0;
    for (let i = 0; i < 7;   i++) ORBS.push(new Orb());
    for (let i = 0; i < 180; i++) STARS.push(new Star());
    for (let i = 0; i < 4;   i++) SHOOTS.push(new ShootingStar());
    for (let i = 0; i < 80;  i++) SPACE_PARTICLES.push(new SpaceParticle());
  } else if (currentTheme === 'waves') {
    initWaves();
  } else if (currentTheme === 'matrix') {
    initMatrix();
  }
}
initTheme();

window.addEventListener('resize', () => {
  resizeCanvas();
  initTheme();
});

// ──────────────────────────────────────────────
// MAIN ANIMATION LOOP
// ──────────────────────────────────────────────
let raf = 0;
function render(t) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  if (currentTheme === 'space') {
    ORBS.forEach(o => { o.update(); o.draw(); });
    drawSpaceGrid(t);
    STARS.forEach(s => { s.update(); s.draw(); });
    SHOOTS.forEach(s => { s.update(); s.draw(); });
    SPACE_PARTICLES.forEach(p => { p.update(); p.draw(); });
    drawSpaceConnections();
    drawMouseGlow();
  } else if (currentTheme === 'waves') {
    drawWaves(t);
    drawMouseGlow();
  } else if (currentTheme === 'matrix') {
    drawMatrix();
    drawMouseGlow();
  }

  raf = requestAnimationFrame(render);
}
render(0);

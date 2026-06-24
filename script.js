/* ─────────────────────────────
   PORTFOLIO GOLD — script.js
───────────────────────────── */

// ═══════════════════════════════
// 1. CUSTOM CURSOR
// ═══════════════════════════════
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth trail
function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  trail.style.left = trailX + 'px';
  trail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Cursor effects on interactive elements
const interactables = document.querySelectorAll('a, button, input, textarea, .tech-icon, .filter-btn, .project-card');
interactables.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
    trail.style.transform  = 'translate(-50%,-50%) scale(0.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    trail.style.transform  = 'translate(-50%,-50%) scale(1)';
  });
});

// ═══════════════════════════════
// 2. NAVBAR SCROLL + ACTIVE LINK
// ═══════════════════════════════
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ═══════════════════════════════
// 3. HAMBURGER MENU
// ═══════════════════════════════
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinksEl.classList.contains('open')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.forEach(l => l.addEventListener('click', () => {
  navLinksEl.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform=''; s.style.opacity=''; });
}));

// ═══════════════════════════════
// 4. CANVAS BACKGROUND
// ═══════════════════════════════
// Background animations have been modularized and moved to canvas.js.


// ═══════════════════════════════
// 5. SCROLL REVEAL
// ═══════════════════════════════
const revealEls = document.querySelectorAll(
  '.about-card, .about-text, .skill-category, .tech-icon, .project-card, .testimonial-card, .contact-item, .contact-form, .contact-info'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ═══════════════════════════════
// 6. COUNTER ANIMATION
// ═══════════════════════════════
const statNums = document.querySelectorAll('.stat-num');
let countersStarted = false;

const counterObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    statNums.forEach(el => {
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 60;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current);
      }, 25);
    });
  }
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// ═══════════════════════════════
// 7. SKILL BAR ANIMATION
// ═══════════════════════════════
const skillBars = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const w = entry.target.dataset.width;
      setTimeout(() => { entry.target.style.width = w + '%'; }, 200);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
skillBars.forEach(b => skillObserver.observe(b));

// ═══════════════════════════════
// 8. PROJECT FILTER
// ═══════════════════════════════
const filterBtns    = document.querySelectorAll('.filter-btn');
const projectCards  = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      if (match) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeUp 0.5s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ═══════════════════════════════
// 9. CONTACT FORM
// ═══════════════════════════════
const form        = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    // Button loading state
    submitBtn.innerHTML = '<span>Yuborilmoqda...</span>';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    setTimeout(() => {
      form.reset();
      submitBtn.innerHTML = `<span>Xabar yuborish</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
        </svg>`;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '';

      formSuccess.style.display = 'block';
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 1800);
  });
}

// ═══════════════════════════════
// 10. SMOOTH SCROLL + NAV LINK
// ═══════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ═══════════════════════════════
// 11. GOLD SHIMMER ON SECTION TITLES
// ═══════════════════════════════
const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        title.style.animation = 'fadeUp 0.8s ease both';
        observer.unobserve(title);
      }
    });
  }, { threshold: 0.5 });
  observer.observe(title);
});

// ═══════════════════════════════
// 12. TILT EFFECT ON PROJECT CARDS
// ═══════════════════════════════
projectCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const tiltX = (y - cy) / 15;
    const tiltY = -(x - cx) / 15;
    card.style.transform = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ═══════════════════════════════
// 13. TYPING EFFECT FOR HERO TITLE
// ═══════════════════════════════
// Already handled by CSS animations. Add a blinking cursor for the code block.
const codeLine = document.querySelectorAll('.code-line');
codeLine.forEach((line, i) => {
  line.style.opacity = '0';
  line.style.transition = `opacity 0.4s ease`;
  setTimeout(() => { line.style.opacity = '1'; }, 800 + i * 300);
});

// ═══════════════════════════════
// 14. PARALLAX HERO RINGS
// ═══════════════════════════════
const rings = document.querySelectorAll('.hero-bg-ring');
window.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5);
  const y = (e.clientY / window.innerHeight - 0.5);
  rings.forEach((ring, i) => {
    const strength = (i + 1) * 15;
    ring.style.transform = `translate(${x * strength}px, ${y * strength}px) rotate(${Date.now() * 0.001 * (i%2?1:-1)}deg)`;
  });
});

console.log('%c✦ Portfolio Loaded ✦', 'color: #d4a843; font-size: 18px; font-weight: bold;');
console.log('%cSardor Toshmatov | Full-Stack Developer', 'color: #f0c96a; font-size: 12px;');

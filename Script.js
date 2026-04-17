gsap.registerPlugin(ScrollTrigger);

/* =========================
   GRAIN TEXTURE CANVAS
========================= */
const grainCanvas = document.getElementById('grain');
const grainCtx = grainCanvas.getContext('2d');

function initGrain() {
  grainCanvas.width = window.innerWidth;
  grainCanvas.height = window.innerHeight;
  
  const imageData = grainCtx.createImageData(grainCanvas.width, grainCanvas.height);
  const data = imageData.data;
  
  for (let i = 0; i < data.length; i += 4) {
    const val = Math.random() * 255;
    data[i] = val;
    data[i + 1] = val;
    data[i + 2] = val;
    data[i + 3] = 30;
  }
  
  grainCtx.putImageData(imageData, 0, 0);
}

initGrain();
window.addEventListener('resize', initGrain);

/* =========================
   CUSTOM CURSOR
========================= */
const cursor = document.querySelector('.cursor');
const cursorGlow = document.querySelector('.cursor-glow');

let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateCursor() {
  const dx = mouseX - glowX;
  const dy = mouseY - glowY;
  
  glowX += dx * 0.15;
  glowY += dy * 0.15;
  
  cursorGlow.style.left = glowX + 'px';
  cursorGlow.style.top = glowY + 'px';
  
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor interactions
document.querySelectorAll('a, button, .sushi-item, .omakase-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)';
    cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});

/* =========================
   NAVIGATION SCROLL
========================= */
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* =========================
   SMOOTH SCROLL
========================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

/* =========================
   HERO ANIMATIONS
========================= */
// Label
gsap.from('.hero-label', {
  opacity: 0,
  y: -40,
  duration: 1,
  delay: 0.2,
  ease: 'power3.out'
});

// Title
const titleTimeline = gsap.timeline({ delay: 0.4 });
titleTimeline
  .from('.title-kanji', {
    opacity: 0,
    y: 80,
    rotationX: -90,
    duration: 1.2,
    ease: 'power4.out'
  })
  .from('.title-main .word', {
    opacity: 0,
    y: 120,
    rotationX: -90,
    duration: 1,
    stagger: 0.15,
    ease: 'power4.out'
  }, '-=0.8');

// Description
gsap.from('.hero-desc', {
  opacity: 0,
  y: 40,
  duration: 0.8,
  delay: 1.2,
  ease: 'power3.out'
});

// Buttons
gsap.from('.hero-actions button', {
  opacity: 0,
  y: 40,
  scale: 0.9,
  duration: 0.8,
  stagger: 0.15,
  delay: 1.5,
  ease: 'back.out(1.7)'
});

// Stats
gsap.from('.hero-stats .stat', {
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.12,
  delay: 1.8,
  ease: 'power3.out'
});

// Character
gsap.from('.hero-character', {
  opacity: 0,
  scale: 0.8,
  duration: 1.5,
  delay: 0.3,
  ease: 'power2.out'
});

// Scroll indicator
gsap.from('.scroll-indicator', {
  opacity: 0,
  y: -30,
  duration: 1,
  delay: 2.2,
  ease: 'power3.out'
});

/* =========================
   CHARACTER ANIMATIONS
========================= */
const eyes = document.querySelectorAll('#Eyes circle');
const zaemon = document.getElementById('zaemon');

// Eye tracking
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  eyes.forEach(eye => {
    const moveX = x * 6;
    const moveY = y * 6;
    eye.setAttribute('transform', `translate(${moveX}, ${moveY})`);
  });
});

// Floating
gsap.to(zaemon, {
  y: 20,
  duration: 4,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

// Blinking
setInterval(() => {
  eyes.forEach(eye => {
    gsap.to(eye, {
      scaleY: 0.1,
      transformOrigin: 'center',
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });
  });
}, 4500);

/* =========================
   PARALLAX EFFECTS
========================= */
gsap.to('.hero-character', {
  y: 250,
  opacity: 0.02,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1
  }
});

gsap.to('.brush-stroke', {
  y: 150,
  opacity: 0,
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1
  }
});

/* =========================
   SECTION ANIMATIONS
========================= */
// Fade in sections
gsap.utils.toArray('.philosophy, .conveyor, .omakase, .reservation').forEach(section => {
  gsap.from(section, {
    opacity: 0,
    y: 100,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
});

// Section headers
gsap.utils.toArray('.section-header').forEach(header => {
  gsap.from(header.children, {
    opacity: 0,
    y: 60,
    duration: 0.8,
    stagger: 0.15,
    scrollTrigger: {
      trigger: header,
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
});

/* =========================
   PHILOSOPHY SECTION
========================= */
gsap.from('.phil-content > *', {
  opacity: 0,
  x: -60,
  duration: 0.8,
  stagger: 0.15,
  scrollTrigger: {
    trigger: '.phil-grid',
    start: 'top 75%',
    toggleActions: 'play none none none'
  }
});

gsap.from('.image-card', {
  opacity: 0,
  x: 60,
  scale: 0.95,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.phil-grid',
    start: 'top 75%',
    toggleActions: 'play none none none'
  }
});

/* =========================
   BELT CONVEYOR
========================= */
let beltTween = null;

function initBelt() {
  const track = document.querySelector('.belt-track');
  const wrapper = document.querySelector('.belt-wrapper');

  if (!track || !wrapper) return;

  // Duplicate
  const originalContent = track.innerHTML;
  track.innerHTML = originalContent + originalContent;

  setTimeout(() => {
    const width = track.scrollWidth / 2;

    beltTween = gsap.to(track, {
      x: -width,
      duration: 40,
      ease: 'none',
      repeat: -1
    });

    // Slow on hover
    wrapper.addEventListener('mouseenter', () => {
      gsap.to(beltTween, { timeScale: 0.15, duration: 0.6 });
    });
    
    wrapper.addEventListener('mouseleave', () => {
      gsap.to(beltTween, { timeScale: 1, duration: 0.6 });
    });

  }, 600);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBelt);
} else {
  initBelt();
}

/* =========================
   OMAKASE CARDS (HORIZONTAL SCROLL)
========================= */
// Animation disabled - cards are immediately visible
// Uncomment below to enable entrance animation once cards are confirmed working
/*
setTimeout(() => {
  const sushiCards = document.querySelectorAll('.sushi-card');
  if (sushiCards.length > 0) {
    gsap.from(sushiCards, {
      opacity: 0,
      x: 100,
      scale: 0.9,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.scroll-container',
        start: 'top 75%',
        toggleActions: 'play none none none',
        once: true
      }
    });
  }
}, 100);
*/

/* =========================
   RESERVATION
========================= */
gsap.from('.res-info > *', {
  opacity: 0,
  x: -50,
  duration: 0.6,
  stagger: 0.1,
  scrollTrigger: {
    trigger: '.res-grid',
    start: 'top 75%',
    toggleActions: 'play none none none'
  }
});

gsap.from('.res-form-wrap', {
  opacity: 0,
  x: 50,
  duration: 0.8,
  scrollTrigger: {
    trigger: '.res-grid',
    start: 'top 75%',
    toggleActions: 'play none none none'
  }
});

/* =========================
   FORM SUBMISSION
========================= */
const form = document.getElementById('reservationForm');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    gsap.to(form, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      onComplete: () => {
        form.innerHTML = `
          <div style="text-align: center; padding: 80px 40px;">
            <div style="font-size: 72px; margin-bottom: 24px; opacity: 0.8;">✓</div>
            <h3 style="font-size: 32px; margin-bottom: 16px; font-family: var(--font-display);">Reservation Confirmed</h3>
            <p style="color: rgba(255, 255, 255, 0.6); font-size: 16px;">We'll send you a confirmation email shortly</p>
          </div>
        `;
        gsap.to(form, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
      }
    });
  });
}

/* =========================
   FOOTER
========================= */
gsap.from('.footer-main > *', {
  opacity: 0,
  y: 50,
  duration: 0.6,
  stagger: 0.2,
  scrollTrigger: {
    trigger: '.footer',
    start: 'top 80%',
    toggleActions: 'play none none none'
  }
});

/* =========================
   SAKURA SYSTEM
========================= */
const sakuraContainer = document.getElementById('sakura-container');
const petalPath = 'M16 2 Q20 2, 24 8 T26 18 Q26 26, 16 30 Q6 26, 6 18 T8 8 Q12 2, 16 2 Z';

function createPetalSVG(id) {
  return `
    <svg viewBox="0 0 32 32">
      <defs>
        <linearGradient id="grad-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffd1dc"/>
          <stop offset="50%" stop-color="#ffb3c6"/>
          <stop offset="100%" stop-color="#ff8fab"/>
        </linearGradient>
      </defs>
      <path d="${petalPath}" fill="url(#grad-${id})"/>
    </svg>
  `;
}

function createPetal() {
  if (!sakuraContainer) return;

  const petal = document.createElement('div');
  petal.classList.add('petal');

  const id = Math.random().toString(36).substr(2, 5);
  petal.innerHTML = createPetalSVG(id);

  petal.style.left = Math.random() * window.innerWidth + 'px';
  petal.style.top = '-50px';

  sakuraContainer.appendChild(petal);
  animatePetal(petal);
}

function animatePetal(petal) {
  const duration = 12 + Math.random() * 12;
  const drift = (Math.random() - 0.5) * 400;
  const swing = 50 + Math.random() * 60;

  gsap.to(petal, {
    y: window.innerHeight + 100,
    x: '+=' + drift,
    rotation: Math.random() * 720 - 360,
    duration,
    ease: 'none',
    onComplete: () => petal.remove()
  });

  gsap.to(petal, {
    x: '+=' + swing,
    repeat: -1,
    yoyo: true,
    duration: 3 + Math.random() * 2,
    ease: 'sine.inOut'
  });

  gsap.to(petal, {
    rotation: '+=180',
    repeat: -1,
    yoyo: true,
    duration: 2 + Math.random() * 2,
    ease: 'sine.inOut'
  });
}

setInterval(createPetal, 800);

/* =========================
   SCROLL PROGRESS
========================= */
const scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
  position: fixed;
  top: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, #D4145A, #FF6B9D);
  z-index: 10001;
  transition: width 0.1s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
  const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
});

/* =========================
   PERFORMANCE
========================= */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(0);
}

document.querySelector(".nav-cta").addEventListener("click", () => {
  document.querySelector("#contact").scrollIntoView({
    behavior: "smooth"
  });
});

console.log('🍣 Sushi Universe - Award-Winning Experience Loaded');
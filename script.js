// ===================== PRESENTATION CONTROLLER =====================
const TOTAL_SLIDES = 16;
let currentSlide = 1;
let isAnimating = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  buildNavDots();
  createParticles('particles');
  createParticles('particles2');
  updateUI();
  triggerSlideAnimations(1);
});

// Build navigation dots
function buildNavDots() {
  const container = document.getElementById('navDots');
  container.innerHTML = '';
  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    const dot = document.createElement('button');
    dot.className = 'nav-dot' + (i === 1 ? ' active' : '');
    dot.title = `Slide ${i}`;
    dot.onclick = () => goToSlide(i);
    container.appendChild(dot);
  }
}

// Change slide by offset
function changeSlide(dir) {
  const next = currentSlide + dir;
  if (next >= 1 && next <= TOTAL_SLIDES) goToSlide(next);
}

// Go to specific slide
function goToSlide(num) {
  if (isAnimating || num === currentSlide) return;
  isAnimating = true;

  const outgoing = document.getElementById(`slide-${currentSlide}`);
  const incoming = document.getElementById(`slide-${num}`);
  const dir = num > currentSlide ? 1 : -1;

  // Setup incoming off-screen
  incoming.style.transform = `translateX(${dir * 100}%)`;
  incoming.classList.add('active');
  incoming.style.opacity = '1';

  // Animate outgoing
  outgoing.style.transition = 'all 0.55s cubic-bezier(0.4,0,0.2,1)';
  incoming.style.transition = 'all 0.55s cubic-bezier(0.4,0,0.2,1)';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      outgoing.style.transform = `translateX(${-dir * 100}%)`;
      outgoing.style.opacity = '0';
      incoming.style.transform = 'translateX(0)';

      setTimeout(() => {
        outgoing.classList.remove('active');
        outgoing.style.transform = '';
        outgoing.style.opacity = '';
        outgoing.style.transition = '';
        incoming.style.transition = '';
        currentSlide = num;
        isAnimating = false;
        updateUI();
        triggerSlideAnimations(num);
      }, 570);
    });
  });
}

// Update progress bar, counter, nav dots
function updateUI() {
  // Progress
  const pct = ((currentSlide - 1) / (TOTAL_SLIDES - 1)) * 100;
  document.getElementById('progressBar').style.width = pct + '%';

  // Counter
  document.getElementById('slideCounter').textContent = `${currentSlide} / ${TOTAL_SLIDES}`;

  // Dots
  document.querySelectorAll('.nav-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i + 1 === currentSlide);
  });

  // Arrows
  document.getElementById('prevBtn').style.opacity = currentSlide === 1 ? '0.3' : '1';
  document.getElementById('nextBtn').style.opacity = currentSlide === TOTAL_SLIDES ? '0.3' : '1';
}

// Trigger animations on slide entry
function triggerSlideAnimations(slideNum) {
  const slide = document.getElementById(`slide-${slideNum}`);
  if (!slide) return;

  // Re-trigger .animate-in elements
  const animEls = slide.querySelectorAll('.animate-in');
  animEls.forEach(el => {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = '';
  });

  // Trigger bar chart animation on slide 14
  if (slideNum === 14) {
    setTimeout(() => animateBars(), 300);
  }

  // Animate agenda items on slide 2
  if (slideNum === 2) {
    const items = slide.querySelectorAll('.agenda-item');
    items.forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(16px)';
      setTimeout(() => {
        item.style.transition = 'all 0.4s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, i * 60);
    });
  }

  // Animate tech pills on slide 12
  if (slideNum === 12) {
    const pills = slide.querySelectorAll('.tech-pill');
    pills.forEach((pill, i) => {
      pill.style.opacity = '0';
      pill.style.transform = 'translateX(-12px)';
      setTimeout(() => {
        pill.style.transition = 'all 0.35s ease';
        pill.style.opacity = '1';
        pill.style.transform = 'translateX(0)';
      }, i * 50);
    });
  }

  // Animate timeline events on slide 4
  if (slideNum === 4) {
    const events = slide.querySelectorAll('.timeline-event');
    events.forEach((ev, i) => {
      ev.style.opacity = '0';
      ev.style.transform = ev.classList.contains('left') ? 'translateX(-30px)' : 'translateX(30px)';
      setTimeout(() => {
        ev.style.transition = 'all 0.5s ease';
        ev.style.opacity = '1';
        ev.style.transform = 'translateX(0)';
      }, i * 150 + 200);
    });
  }

  // Animate sector cards on slide 10
  if (slideNum === 10) {
    const cards = slide.querySelectorAll('.sector-card');
    cards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'scale(0.9)';
      setTimeout(() => {
        card.style.transition = 'all 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }, i * 80 + 100);
    });
  }

  // Animate future cards on slide 15
  if (slideNum === 15) {
    const cards = slide.querySelectorAll('.future-card');
    cards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'all 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 80 + 100);
    });
  }
}

// Animate impact bars on slide 14
function animateBars() {
  const bars = document.querySelectorAll('.i-bar');
  bars.forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0';
    bar.style.transition = 'width 1s cubic-bezier(0.4,0,0.2,1)';
    setTimeout(() => { bar.style.width = target; }, 50);
  });
}

// ===================== PARTICLES =====================
function createParticles(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const colors = ['rgba(59,130,246,', 'rgba(139,92,246,', 'rgba(16,185,129,', 'rgba(245,158,11,'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)] + (Math.random() * 0.4 + 0.1) + ')';
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 10;
    p.style.cssText = `
      width:${size}px; height:${size}px; background:${color};
      left:${left}%; bottom:-10px;
      animation-duration:${duration}s; animation-delay:-${delay}s;
    `;
    container.appendChild(p);
  }
}

// ===================== KEYBOARD NAVIGATION =====================
document.addEventListener('keydown', (e) => {
  switch(e.key) {
    case 'ArrowRight': case 'ArrowDown': case ' ': case 'PageDown':
      e.preventDefault(); changeSlide(1); break;
    case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
      e.preventDefault(); changeSlide(-1); break;
    case 'Home': e.preventDefault(); goToSlide(1); break;
    case 'End': e.preventDefault(); goToSlide(TOTAL_SLIDES); break;
  }
});

// ===================== TOUCH / SWIPE =====================
let touchStartX = 0, touchStartY = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    changeSlide(dx < 0 ? 1 : -1);
  }
}, { passive: true });

// ===================== FULLSCREEN TOGGLE =====================
document.addEventListener('dblclick', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
});

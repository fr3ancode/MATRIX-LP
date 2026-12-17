// ===== Matrix Media — Landing Page Interactions =====

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initNavToggle();
  initReveal();
  initContactForm();
  initMatrixRain();
});

// Header background on scroll
function initHeaderScroll() {
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Mobile nav toggle
function initNavToggle() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// Scroll reveal animations
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item, i) => {
    item.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
    observer.observe(item);
  });
}

// Contact form (client-side only, no backend configured)
function initContactForm() {
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();

    if (!name || !phone || !email) {
      note.textContent = 'נא למלא שם, טלפון ואימייל.';
      note.style.color = '#ef4444';
      return;
    }

    note.textContent = `תודה ${name}! קיבלנו את הפרטים ונחזור אליך תוך יום עסקים.`;
    note.style.color = '';
    form.reset();
  });
}

// Matrix digital rain effect for hero background
function initMatrixRain() {
  const canvas = document.getElementById('matrix-rain');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');

  const terms = [
    'CPC', 'CPA', 'CPM', 'CTR', 'CVR', 'ROAS', 'ROI', 'KPI', 'PPC', 'SEO',
    'A/B TEST', 'Google Ads', 'Meta Ads', 'רימרקטינג', 'לידים', 'המרה',
    'קמפיין', 'תקציב', 'קליק', 'חשיפה', 'יעד קהל', 'בידינג', 'אופטימיזציה',
    'אנליטיקס', 'קהל יעד', 'ROAS x3', 'קונברז\'ן',
  ];
  const rowHeight = 20;
  let columnWidth;
  let columns, drops, dropTerms, dropSpeed;
  let width, height;

  function pickTerm() {
    return terms[Math.floor(Math.random() * terms.length)];
  }

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    columnWidth = width < 700 ? 110 : 150;
    columns = Math.max(1, Math.floor(width / columnWidth));
    drops = new Array(columns).fill(0).map(() => Math.random() * -30);
    dropTerms = new Array(columns).fill(0).map(pickTerm);
    dropSpeed = new Array(columns).fill(0).map(() => 0.12 + Math.random() * 0.18);
  }

  const hebrewPattern = /[\u0590-\u05FF]/;
  const latinFont = '700 16px "Courier New", monospace';
  const hebrewFont = '700 16px "Rubik", "Segoe UI", sans-serif';

  function draw() {
    ctx.fillStyle = 'rgba(5, 6, 8, 0.08)';
    ctx.fillRect(0, 0, width, height);

    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(110, 231, 196, 0.6)';
    ctx.shadowBlur = 8;

    for (let i = 0; i < columns; i++) {
      const text = dropTerms[i];
      const x = i * columnWidth + columnWidth / 2;
      const y = drops[i] * rowHeight;

      ctx.font = hebrewPattern.test(text) ? hebrewFont : latinFont;

      const grad = ctx.createLinearGradient(0, y - 90, 0, y);
      grad.addColorStop(0, 'rgba(52, 211, 153, 0)');
      grad.addColorStop(1, 'rgba(142, 245, 211, 1)');
      ctx.fillStyle = grad;
      ctx.fillText(text, x, y);

      if (y > height && Math.random() > 0.985) {
        drops[i] = Math.random() * -10;
        dropTerms[i] = pickTerm();
      }
      drops[i] += dropSpeed[i];
    }
  }

  resize();
  window.addEventListener('resize', resize);

  let animId;
  function loop() {
    draw();
    animId = requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animId);
    } else {
      loop();
    }
  });
}

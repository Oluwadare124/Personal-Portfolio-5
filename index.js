/* ============================================================
   OLUWADARE ESTHER OREOFEOLUWA — PORTFOLIO SCRIPTS
   Compatible: macOS 11.7 (Big Sur) · Safari 15 · Chrome · Firefox
   B.Eng. Software Engineering · Caleb University, Lagos
   ============================================================ */

'use strict';

/* ——————————————————————————————————————
   1. CONSTELLATION CANVAS
—————————————————————————————————————— */
(function initConstellation() {
  const canvas = document.getElementById('constellation-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const STAR_COUNT   = 90;
  const LINK_DIST    = 150;
  const SPEED        = 0.25;
  const STAR_COLOR   = 'rgba(167,139,250,';
  const LINK_COLOR   = 'rgba(167,139,250,';

  let W, H, stars = [];
  let mouse = { x: -9999, y: -9999 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createStar() {
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: (Math.random() - 0.5) * SPEED,
      vy: (Math.random() - 0.5) * SPEED,
      r:  Math.random() * 1.5 + 0.5,
      o:  Math.random() * 0.6 + 0.2,
    };
  }

  function init() {
    resize();
    stars = Array.from({ length: STAR_COUNT }, createStar);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    stars.forEach(s => {
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < 0 || s.x > W) s.vx *= -1;
      if (s.y < 0 || s.y > H) s.vy *= -1;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = STAR_COLOR + s.o + ')';
      ctx.fill();
    });

    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const dx = stars[i].x - stars[j].x;
        const dy = stars[i].y - stars[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.3;
          ctx.beginPath();
          ctx.moveTo(stars[i].x, stars[i].y);
          ctx.lineTo(stars[j].x, stars[j].y);
          ctx.strokeStyle = LINK_COLOR + alpha + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Mouse repulsion
      const mdx = stars[i].x - mouse.x;
      const mdy = stars[i].y - mouse.y;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < LINK_DIST) {
        const alpha = (1 - mdist / LINK_DIST) * 0.5;
        ctx.beginPath();
        ctx.moveTo(stars[i].x, stars[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = 'rgba(110,231,183,' + alpha + ')';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  init();
  draw();
})();


/* ——————————————————————————————————————
   2. NAVIGATION — scroll + mobile menu
—————————————————————————————————————— */
(function initNav() {
  const nav      = document.getElementById('nav');
  const menuBtn  = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  let menuOpen = false;

  function toggleMenu() {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    const spans = menuBtn.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  }

  menuBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (menuOpen) toggleMenu();
    });
  });

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Active link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(s => observer.observe(s));
})();


/* ——————————————————————————————————————
   3. ROLE ROTATOR IN HERO
—————————————————————————————————————— */
(function initRoleRotator() {
  const roles = document.querySelectorAll('.hero__role');
  if (!roles.length) return;

  let current = 0;

  setInterval(() => {
    roles[current].classList.remove('active');
    roles[current].classList.add('exit');

    setTimeout(() => {
      roles[current].classList.remove('exit');
      current = (current + 1) % roles.length;
      roles[current].classList.add('active');
    }, 500);

  }, 2800);
})();


/* ——————————————————————————————————————
   4. COUNTER ANIMATION
—————————————————————————————————————— */
(function initCounters() {
  const counters = document.querySelectorAll('.hero__stat-num[data-target]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current < target) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
})();


/* ——————————————————————————————————————
   5. SCROLL-TRIGGERED FADE-IN (skill cards)
—————————————————————————————————————— */
(function initFadeIn() {
  const cards = document.querySelectorAll('.skill-card');
  if (!cards.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.dataset.delay || '0', 10);
        setTimeout(() => e.target.classList.add('visible'), delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(c => obs.observe(c));
})();


/* ——————————————————————————————————————
   6. TIMELINE ANIMATION
—————————————————————————————————————— */
(function initTimeline() {
  const items = document.querySelectorAll('.timeline__item');
  if (!items.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateX(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = item.classList.contains('timeline__item--left')
      ? 'translateX(-30px)' : 'translateX(30px)';
    item.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
    obs.observe(item);
  });
})();


/* ——————————————————————————————————————
   7. TESTIMONIALS CAROUSEL
—————————————————————————————————————— */
(function initTestimonials() {
  const track  = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('testimPrev');
  const nextBtn = document.getElementById('testimNext');
  const dotsEl  = document.getElementById('testimDots');

  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoTimer;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + total) % total;
    const offset = current * (100 / 2);
    track.style.transform = `translateX(-${offset}%)`;

    dotsEl.querySelectorAll('.testimonials__dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });

    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  resetAuto();
})();


/* ——————————————————————————————————————
   8. CONTACT FORM — validation + fake submit
—————————————————————————————————————— */
(function initForm() {
  const form    = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = form.querySelector('#name');
  const emailInput   = form.querySelector('#email');
  const messageInput = form.querySelector('#message');
  const nameErr      = form.querySelector('#nameError');
  const emailErr     = form.querySelector('#emailError');
  const messageErr   = form.querySelector('#messageError');
  const submitBtn    = form.querySelector('[type="submit"]');
  const btnText      = submitBtn.querySelector('.btn__text');
  const btnLoader    = submitBtn.querySelector('.btn__loader');
  const successBox   = document.getElementById('formSuccess');

  function showError(input, errEl, msg) {
    errEl.textContent = msg;
    input.style.borderColor = '#FC8181';
  }

  function clearError(input, errEl) {
    errEl.textContent = '';
    input.style.borderColor = '';
  }

  function validateEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function validate() {
    let ok = true;

    if (!nameInput.value.trim()) {
      showError(nameInput, nameErr, 'Please enter your name.');
      ok = false;
    } else {
      clearError(nameInput, nameErr);
    }

    if (!emailInput.value.trim()) {
      showError(emailInput, emailErr, 'Please enter your email.');
      ok = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput, emailErr, 'Please enter a valid email address.');
      ok = false;
    } else {
      clearError(emailInput, emailErr);
    }

    if (!messageInput.value.trim()) {
      showError(messageInput, messageErr, 'Please write a message.');
      ok = false;
    } else {
      clearError(messageInput, messageErr);
    }

    return ok;
  }

  // Live validation
  [nameInput, emailInput, messageInput].forEach(el => {
    el.addEventListener('input', validate);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;

    // Loading state
    btnText.hidden = true;
    btnLoader.hidden = false;
    submitBtn.disabled = true;

    // Simulate async send
    setTimeout(() => {
      btnText.hidden = false;
      btnLoader.hidden = true;
      submitBtn.disabled = false;
      successBox.hidden = false;
      form.reset();

      setTimeout(() => { successBox.hidden = true; }, 6000);
    }, 1800);
  });
})();


/* ——————————————————————————————————————
   9. SMOOTH REVEAL FOR SECTIONS
—————————————————————————————————————— */
(function initSectionReveal() {
  const sections = document.querySelectorAll('.section');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(32px)';
    s.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    obs.observe(s);
  });
})();


/* ——————————————————————————————————————
   10. TILT EFFECT ON HERO CARD
—————————————————————————————————————— */
(function initTilt() {
  const card = document.querySelector('.hero__card');
  if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const rx   = ((e.clientY - cy) / (rect.height / 2)) * 8;
    const ry   = ((e.clientX - cx) / (rect.width  / 2)) * -8;
    const val  = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-16px)`;
    card.style.webkitTransform = val;
    card.style.transform = val;
  });

  card.addEventListener('mouseleave', () => {
    card.style.webkitTransform = '';
    card.style.transform = '';
  });
})();


/* ——————————————————————————————————————
   11. CURSOR GLOW (optional ambient effect)
—————————————————————————————————————— */
(function initCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip touch devices

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(glow);

  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY  + 'px';
  }, { passive: true });

  window.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  window.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
})();


/* ——————————————————————————————————————
   12. ACTIVE NAV LINK STYLE
—————————————————————————————————————— */
(function injectActiveStyle() {
  const style = document.createElement('style');
  style.textContent = `
    .nav__link.active {
      color: var(--clr-pearl) !important;
    }
    .nav__link.active::after {
      width: 100% !important;
    }
  `;
  document.head.appendChild(style);
})();
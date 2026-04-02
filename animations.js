/* ═══════════════════════════════════════════════════════════
   animations.js  –  CommunityHub global animations
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── PAGE VEIL ──────────────────────────────────────────── */
  const veil = document.createElement('div');
  veil.id = 'ch-page-veil';
  document.body.prepend(veil);

  // Intercept internal page links for a smooth fade-out
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('javascript') ||
        href.startsWith('mailto') || href.startsWith('tel') ||
        a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return;
    // Only same-origin navigation
    try {
      const url = new URL(href, location.href);
      if (url.origin !== location.origin) return;
    } catch (_) { return; }
    e.preventDefault();
    veil.classList.add('active');
    setTimeout(() => { location.href = href; }, 280);
  });

  /* ── NAVBAR SHRINK ON SCROLL ────────────────────────────── */
  const nav = document.getElementById('mainNav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('ch-nav-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── SCROLL REVEAL ──────────────────────────────────────── */
  function initScrollReveal() {
    // Auto-tag common structural elements
    const AUTO_SELECTORS = [
      '.resource-card',
      '.feature-card',
      '.home-rc',
      '.fav-card',
      '.about-section .col-lg-6',
      '.about-section .col-md-4',
      '.about-section .col-md-6',
      '.page-structure-step',
      '.stat-card',
      'section > .container > h2',
      'section > .container > .row',
      '.references-section h3',
    ];

    AUTO_SELECTORS.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        if (!el.classList.contains('ch-reveal') &&
            !el.classList.contains('ch-reveal-left') &&
            !el.classList.contains('ch-reveal-right') &&
            !el.classList.contains('ch-reveal-scale')) {
          el.classList.add('ch-reveal');
        }
      });
    });

    // Auto-stagger grid rows and card grids
    const STAGGER_SELECTORS = [
      '.row.g-4',
      '.row.g-3',
      '#resourceGrid',
      '#favGrid',
      '.home-featured-grid',
    ];
    STAGGER_SELECTORS.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.classList.add('ch-stagger');
      });
    });

    const revealEls = document.querySelectorAll(
      '.ch-reveal, .ch-reveal-left, .ch-reveal-right, .ch-reveal-scale'
    );

    if (!revealEls.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ch-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  /* ── BUTTON RIPPLE ──────────────────────────────────────── */
  function initRipple() {
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('button, .btn, .home-rc-link, .nav-link');
      if (!btn) return;
      btn.classList.add('ch-ripple-host');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.6;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top  - size / 2;
      const ripple = document.createElement('span');
      ripple.className = 'ch-ripple-wave';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  /* ── COUNTER ANIMATION ──────────────────────────────────── */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const fmt = (n) => n.toLocaleString();
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.counter);
        const duration = 1400;
        const start = performance.now();
        const isFloat = String(target).includes('.');
        const decimals = isFloat ? (String(target).split('.')[1] || '').length : 0;

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const val = eased * target;
          el.textContent = isFloat ? val.toFixed(decimals) : fmt(Math.round(val));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(el => obs.observe(el));
  }

  /* ── FLOATING BLOBS IN HERO ─────────────────────────────── */
  function initHeroBlobs() {
    const COLORS = ['#6366f1', '#22d3ee', '#f59e0b', '#34d399', '#f472b6'];
    const heroes = document.querySelectorAll('.page-hero, .home-hero, #heroSection');
    heroes.forEach(hero => {
      // Make sure hero is positioned
      if (getComputedStyle(hero).position === 'static') {
        hero.style.position = 'relative';
      }
      hero.style.overflow = 'hidden';
      [
        { size: 320, x: '10%',  y: '20%', color: COLORS[0] },
        { size: 260, x: '65%',  y: '50%', color: COLORS[1] },
        { size: 200, x: '40%',  y: '70%', color: COLORS[2] },
      ].forEach(cfg => {
        const blob = document.createElement('div');
        blob.className = 'ch-blob';
        blob.style.cssText = `
          width:${cfg.size}px; height:${cfg.size}px;
          left:${cfg.x}; top:${cfg.y};
          background:${cfg.color};
        `;
        hero.insertBefore(blob, hero.firstChild);
      });
    });
  }

  /* ── SECTION BADGE PULSE ────────────────────────────────── */
  function initBadges() {
    document.querySelectorAll('.eyebrow-tag, .badge').forEach(el => {
      el.classList.add('ch-section-badge');
    });
  }

  /* ── CURSOR SPARKLE ─────────────────────────────────────── */
  function initCursorSparkle() {
    // Only on desktop (pointer: fine)
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const COLORS = ['#6366f1','#22d3ee','#f59e0b','#34d399','#f472b6','#a78bfa'];
    let lastX = 0, lastY = 0, lastTime = 0;

    document.addEventListener('mousemove', function (e) {
      const now = Date.now();
      if (now - lastTime < 60) return; // throttle
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) < 8) return;
      lastX = e.clientX; lastY = e.clientY; lastTime = now;

      const spark = document.createElement('div');
      spark.className = 'ch-spark';
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const sx = (Math.random() - 0.5) * 40 + 'px';
      const sy = (Math.random() - 0.5) * 40 + 'px';
      spark.style.cssText = `
        left:${e.clientX - 4}px;
        top:${e.clientY - 4}px;
        background:${color};
        --sx:${sx};
        --sy:${sy};
      `;
      document.body.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove());
    });
  }

  /* ── SMOOTH SCROLL FOR ANCHOR LINKS ─────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ── SCROLL HINT ARROW IN HERO ──────────────────────────── */
  function initScrollHint() {
    const heroes = document.querySelectorAll('.page-hero, .home-hero, #heroSection');
    heroes.forEach(hero => {
      // Don't add if one already exists
      if (hero.querySelector('.ch-scroll-hint')) return;
      const next = hero.nextElementSibling;
      if (!next) return;
      const hint = document.createElement('a');
      hint.className = 'ch-scroll-hint position-absolute bottom-0 start-50 translate-middle-x mb-4';
      hint.href = '#';
      hint.setAttribute('aria-label', 'Scroll down');
      hint.innerHTML = '<span>Scroll</span><i class="bi bi-chevron-down"></i>';
      hint.addEventListener('click', e => {
        e.preventDefault();
        next.scrollIntoView({ behavior: 'smooth' });
      });
      hero.style.position = hero.style.position || 'relative';
      hero.appendChild(hint);
    });
  }

  /* ── ACTIVE NAV LINK DETECTION ──────────────────────────── */
  function initActiveNav() {
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('#mainNav .nav-link').forEach(a => {
      const href = (a.getAttribute('href') || '').split('/').pop();
      if (href === page) a.classList.add('active');
    });
  }

  /* ── RUN EVERYTHING ─────────────────────────────────────── */
  function boot() {
    initScrollReveal();
    initRipple();
    initCounters();
    initHeroBlobs();
    initBadges();
    initCursorSparkle();
    initSmoothScroll();
    initScrollHint();
    initActiveNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // Re-run scroll reveal after dynamic content loads (resources, favorites)
  window.addEventListener('ch:contentLoaded', () => {
    initScrollReveal();
  });

})();

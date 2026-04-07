/* ════════════════════════════════════════
   main.js  —  Entry point & shared helpers
════════════════════════════════════════ */

/* ── LIGHTBOX ── */
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('open');
}
document.getElementById('lightbox-close').addEventListener('click', () => {
  document.getElementById('lightbox').classList.remove('open');
});
document.getElementById('lightbox').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('open');
});

/* ── FLOATING PETALS ── */
function spawnPetals() {
  const emojis = ['🌸','🌺','🌹','💮','🏵️'];
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left              = Math.random() * 100 + 'vw';
    p.style.animationDuration = (Math.random() * 8 + 5) + 's';
    p.style.animationDelay    = (Math.random() * 8) + 's';
    p.style.fontSize          = (Math.random() * 14 + 10) + 'px';
    document.body.appendChild(p);
  }
}

/* ── BURST GRID helper ── */
function buildBurstCard(p, i) {
  const card = document.createElement('div');
  card.className = 'burst-card';
  card.style.setProperty('--r', (Math.random() * 20 - 10) + 'deg');
  card.style.animationDelay = (i * 0.1) + 's';

  const img = document.createElement('img');
  img.src     = p.url;
  img.loading = 'lazy';
  img.alt     = p.caption;

  const ov  = document.createElement('div'); ov.className = 'overlay';
  const lbl = document.createElement('div'); lbl.className = 'heart-label'; lbl.textContent = '💖';

  card.append(img, ov, lbl);
  card.addEventListener('click', () => openLightbox(p.url));
  return card;
}

/* ── GOOGLE TYPEWRITER ── */
function startTypewriter() {
  const phrase = 'Dünyanın en güzel kızı 🌹';
  const el     = document.getElementById('typewriter');
  let ti = 0;

  function type() {
    if (ti <= phrase.length) {
      el.textContent = phrase.slice(0, ti);
      ti++;
      setTimeout(type, 60);
    } else {
      setTimeout(showGoogleResults, 600);
    }
  }
  type();
}

function showGoogleResults() {
  const resultsEl = document.getElementById('google-results');
  resultsEl.style.display = 'block';

  const grid = document.getElementById('google-grid');
  PHOTOS.slice(0, 6).forEach((p, i) => {
    const card = buildBurstCard(p, i);
    card.style.animationDelay = (i * 0.12) + 's';
    grid.appendChild(card);
  });
}

/* ── BUILD EVERYTHING ── */
function buildAll() {
  /* Burst grid */
  const bg = document.getElementById('burst-grid');
  PHOTOS.forEach((p, i) => bg.appendChild(buildBurstCard(p, i)));

  /* Sliders */
  buildMainSlider();
  buildCineSlider();

  /* Instagram */
  buildInstagram();

  /* Intersection observer — lazy-animate burst cards */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.burst-card').forEach(c => {
    c.style.animationPlayState = 'paused';
    observer.observe(c);
  });
}

/* ── START BUTTON ── */
document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('landing').classList.add('hide');

  setTimeout(() => {
    document.getElementById('main').classList.add('show');
    spawnPetals();
    buildAll();
    startTypewriter();
    startSliderAuto();
    startCineAuto();
  }, 900);
});

/* ── SLIDER BUTTON EVENTS ── */
document.getElementById('slidePrev').addEventListener('click', () => slideMove(-1));
document.getElementById('slideNext').addEventListener('click', () => slideMove(1));
document.getElementById('cinePrev').addEventListener('click',  () => cineMove(-1));
document.getElementById('cineNext').addEventListener('click',  () => cineMove(1));

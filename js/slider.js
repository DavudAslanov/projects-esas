/* ════════════════════════════════════════
   slider.js  —  Main gallery & cinematic slider logic
════════════════════════════════════════ */

/* ── MAIN GALLERY SLIDER ── */
let curSlide  = 0;
let sliderTimer;

function buildMainSlider() {
  const track = document.getElementById('sliderTrack');
  const dots  = document.getElementById('sliderDots');

  PHOTOS.forEach((p, i) => {
    /* slide */
    const sl  = document.createElement('div');
    sl.className = 'slide' + (i === 0 ? ' active' : '');

    const img = document.createElement('img');
    img.src   = p.url;
    img.loading = 'lazy';
    img.alt   = p.caption;

    const cap = document.createElement('div');
    cap.className   = 'slide-caption';
    cap.textContent = p.caption;

    sl.append(img, cap);
    track.appendChild(sl);

    /* dot */
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goSlide(i));
    dots.appendChild(d);
  });
}

function goSlide(n) {
  const slides = [...document.querySelectorAll('#sliderTrack .slide')];
  const dots   = [...document.querySelectorAll('#sliderDots .dot')];

  slides[curSlide].classList.remove('active');
  slides[curSlide].classList.add('exit');
  setTimeout(() => slides[curSlide] && slides[curSlide].classList.remove('exit'), 800);

  curSlide = (n + slides.length) % slides.length;
  slides[curSlide].classList.add('active');
  dots.forEach((d, i) => d.classList.toggle('active', i === curSlide));
}

function slideMove(dir) {
  goSlide(curSlide + dir);
}

function startSliderAuto() {
  sliderTimer = setInterval(() => slideMove(1), 4000);
}

/* ── CINEMATIC SLIDER ── */
let curCine = 0;
let cineTimer;

function buildCineSlider() {
  const track    = document.getElementById('cineTrack');
  const dots     = document.getElementById('cineDots');
  const filmstrip = document.getElementById('filmstrip');

  PHOTOS.forEach((p, i) => {
    /* slide */
    const sl  = document.createElement('div');
    sl.className = 'cine-slide';

    const img = document.createElement('img');
    img.src   = p.url;
    img.loading = 'lazy';
    img.alt   = p.caption;

    const ov  = document.createElement('div');
    ov.className = 'cine-overlay';

    const q   = document.createElement('div');
    q.className   = 'cine-quote';
    q.textContent = QUOTES[i % QUOTES.length];

    ov.appendChild(q);
    sl.append(img, ov);
    track.appendChild(sl);

    /* dot */
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goCine(i));
    dots.appendChild(d);

    /* filmstrip holes */
    for (let j = 0; j < 3; j++) {
      const fh = document.createElement('div');
      fh.className = 'filmhole';
      filmstrip.appendChild(fh);
    }
  });
}

function goCine(n) {
  const total = document.querySelectorAll('#cineTrack .cine-slide').length;
  const dots  = [...document.querySelectorAll('#cineDots .dot')];
  curCine = (n + total) % total;
  document.getElementById('cineTrack').style.transform = `translateX(-${curCine * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === curCine));
}

function cineMove(dir) { goCine(curCine + dir); }

function startCineAuto() {
  cineTimer = setInterval(() => cineMove(1), 5000);
}

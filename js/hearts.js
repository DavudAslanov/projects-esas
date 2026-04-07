/* ════════════════════════════════════════
   hearts.js  —  Floating hearts background
════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('hearts-canvas');
  const ctx    = canvas.getContext('2d');
  const hearts = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  /* Spawn hearts */
  for (let i = 0; i < 40; i++) {
    hearts.push({
      x:       Math.random() * window.innerWidth,
      y:       Math.random() * window.innerHeight + window.innerHeight,
      size:    Math.random() * 18 + 8,
      speed:   Math.random() * 0.8 + 0.3,
      opacity: Math.random() * 0.6 + 0.2,
      sway:    Math.random() * 2 - 1,
      t:       Math.random() * Math.PI * 2,
    });
  }

  function drawHeart(x, y, size, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle   = '#ff6b8a';
    const s = size / 10;
    ctx.beginPath();
    ctx.moveTo(x, y + s);
    ctx.bezierCurveTo(x, y, x - s*4, y, x - s*4, y + s*2.5);
    ctx.bezierCurveTo(x - s*4, y + s*5,  x, y + s*6.5, x, y + s*8);
    ctx.bezierCurveTo(x, y + s*6.5, x + s*4, y + s*5, x + s*4, y + s*2.5);
    ctx.bezierCurveTo(x + s*4, y, x, y, x, y + s);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => {
      h.t += 0.02;
      h.y -= h.speed;
      h.x += Math.sin(h.t) * h.sway;
      if (h.y < -40) {
        h.y = canvas.height + 20;
        h.x = Math.random() * canvas.width;
      }
      drawHeart(h.x, h.y, h.size, h.opacity);
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

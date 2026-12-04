/* Particle Analytx — Site JS v2 (emerald/chartreuse rebrand)
   ---------------------------------------------------------- */

/* ── Mobile nav toggle ── */
document.addEventListener('click', function (e) {
  if (e.target.closest('.navtoggle')) {
    document.querySelector('.hdr').classList.toggle('open');
  }
});

/* ── Scroll-reveal ── */
(function () {
  var els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  els.forEach(function (el) { io.observe(el); });
})();

/* ── Animated bokeh hero particle field ── */
(function () {
  var c = document.querySelector('canvas.field');
  if (!c) return;
  var ctx = c.getContext('2d'), W, H, particles = [], N = 60;

  /* Emerald / chartreuse / turquoise palette */
  var P = [
    '#10B981','#10B981',  /* emerald-500 */
    '#34D399','#34D399',  /* emerald-400 */
    '#6EE7B7',            /* emerald-300 */
    '#A7F3D0',            /* emerald-200 */
    '#84CC16','#84CC16',  /* chartreuse-500 */
    '#06B6D4',            /* turquoise-500 */
    '#67E8F9',            /* turquoise-300 */
    '#D9F99D'             /* chartreuse-200 */
  ];

  function resize() {
    W = c.width = c.offsetWidth;
    H = c.height = c.offsetHeight;
  }

  function spawn() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.5 + Math.random() * 3.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      o: 0.15 + Math.random() * 0.45,
      c: P[Math.floor(Math.random() * P.length)]
    };
  }

  function init() {
    resize();
    particles = [];
    for (var i = 0; i < N; i++) particles.push(spawn());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.dx; p.y += p.dy;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.globalAlpha = p.o;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();

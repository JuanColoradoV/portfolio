/* Design systems scene: sparks of code fly off the light as it moves, and the scene leans with the pointer.
   Decoration only: without it the section reads the same. */
(() => {
  const pin = document.querySelector('.scan__pin');
  const beam = document.querySelector('.scan__beam i:last-child');
  if (!pin || !beam) return;
  // Pin the scene only when it fits the window (short screens, large text); css/motion.css handles the rest
  const section = pin.closest('.scan');
  const fit = () => {
    section.classList.remove('scan--short');
    pin.style.minHeight = '0';
    const short = pin.offsetHeight > document.documentElement.clientHeight + 1;
    pin.style.minHeight = '';
    section.classList.toggle('scan--short', short);
  };
  fit();
  addEventListener('resize', fit);
  addEventListener('load', fit);
  document.fonts?.ready.then(fit);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = Object.assign(document.createElement('canvas'), { className: 'scan__sparks' });
  canvas.setAttribute('aria-hidden', 'true');
  pin.append(canvas);
  const g = canvas.getContext('2d');
  const glyphs = ['{', '}', '#', ':', ';', '"', '--', '/', '[', ']'];
  const inks = ['255,227,189', '255,170,92', '240,110,50', '224,80,46'];
  let bits = [], raf = 0, last = 0, bx = null, w = 0, h = 0, due = 0;

  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = pin.clientWidth; h = pin.clientHeight;
    canvas.width = w * d; canvas.height = h * d;
    g.setTransform(d, 0, 0, d, 0, 0);
  };
  const spawn = (x, y, push) => {
    const text = Math.random() < .34;
    bits.push({
      x, y, text: text && glyphs[Math.random() * glyphs.length | 0], ink: inks[Math.random() * inks.length | 0],
      vx: (Math.random() * 150 + 30) * (Math.random() < .84 ? 1 : -.5) + push, vy: (Math.random() - .62) * 170,
      size: text ? 11 + Math.random() * 11 : 1.5 + Math.random() * 3.5, life: 0, end: .55 + Math.random() * 1.05
    });
  };
  const frame = now => {
    const dt = Math.min((now - last) / 1000, .05); last = now;
    const p = pin.getBoundingClientRect(), b = beam.getBoundingClientRect();
    const x = b.left + b.width / 2 - p.left, top = b.top - p.top, speed = bx === null ? 0 : Math.abs(x - bx) / dt;
    bx = x;
    if (x > 0 && x < w) {
      due += dt * Math.min(20 + speed * .5, 330);
      while (due > 1) { due--; if (bits.length < 260) spawn(x, top + Math.random() * b.height, Math.min(speed * .12, 120)); }
    }
    g.clearRect(0, 0, w, h);
    g.globalCompositeOperation = 'lighter';
    bits = bits.filter(s => (s.life += dt) < s.end);
    for (const s of bits) {
      const k = 1 - s.life / s.end;
      s.vx *= 1 - 1.5 * dt; s.vy += 46 * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
      g.fillStyle = `rgba(${s.ink},${(k * .95).toFixed(3)})`;
      if (s.text) { g.font = `500 ${s.size}px "Geist Mono", monospace`; g.fillText(s.text, s.x, s.y); }
      else g.fillRect(s.x, s.y, s.size, s.size);
    }
    raf = requestAnimationFrame(frame);
  };
  let visible = false;
  const restart = () => {
    cancelAnimationFrame(raf);
    bits = [];
    g.clearRect(0, 0, w, h);
    if (calm.matches) { pin.style.removeProperty('--mx'); pin.style.removeProperty('--my'); }
    else if (visible) { size(); bx = null; last = performance.now(); raf = requestAnimationFrame(frame); }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; restart(); }, { threshold: .15 }).observe(pin);
  calm.addEventListener('change', restart);
  addEventListener('resize', size);
  pin.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || calm.matches) return;
    pin.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
    pin.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
  });
})();

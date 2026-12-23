/* Selected work. Big screens: one stage, the brackets shut on a project and open on the next.
   Small screens: each card opens once. Reduced motion or no JS: plain cards. */
(() => {
  const show = document.getElementById('show');
  if (!show || !show.animate) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const big = matchMedia('(min-width: 67.5em) and (min-height: 42.5em)');   // 1080 x 680; in em so larger text gets rooms
  const pin = show.firstElementChild;
  const items = [...pin.querySelectorAll('.project')];
  const OUT = 'cubic-bezier(.16,1,.3,1)', IN = 'cubic-bezier(.6,0,.9,.35)';
  const BR = 'assets/brand/stage-bracket.webp';
  const bracket = cls => Object.assign(new Image(), { src: BR, alt: '', className: cls, decoding: 'async' });

  const left = bracket('show__br show__br--l'), right = bracket('show__br show__br--r');
  const spark = Object.assign(document.createElement('span'), { className: 'show__spark' });
  const rail = Object.assign(document.createElement('nav'), { className: 'show__rail' });
  rail.setAttribute('aria-label', 'Selected work');
  items.forEach((item, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: '0' + (i + 1) });
    b.setAttribute('aria-label', `Case ${i + 1}: ${item.querySelector('h3').textContent}`);
    b.addEventListener('click', () => jump(i));
    rail.append(b);
  });
  const icon = d => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const step = (label, d, by) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'show__step', innerHTML: icon(d) });
    b.setAttribute('aria-label', label);
    b.addEventListener('click', () => move(by));
    return b;
  };
  const numbers = [...rail.children];
  const prev = step('Previous case', 'M13 8H3M7 4 3 8l4 4', -1), next = step('Next case', 'M3 8h10M9 4l4 4-4 4', 1);
  const skip = Object.assign(document.createElement('a'), { className: 'show__skip', href: '#design-systems', innerHTML: 'Design systems ' + icon('M8 3v10M4 9l4 4 4-4') });
  const scan = document.getElementById('design-systems'), title = document.getElementById('scan-title');
  // modified and non-primary clicks stay with the browser (new tab, new window, download)
  const takeOver = e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    leave();
  };
  skip.addEventListener('click', takeOver);
  document.querySelector('.nav-ds')?.addEventListener('click', takeOver);
  title.tabIndex = -1;
  rail.prepend(prev);
  rail.append(next, skip);
  pin.append(left, right, spark, rail);

  let current = -1, target = 0, busy = false, seen = false, running = [];
  // gen: bumped to drop a transition that is waiting; past: the reader is below the section
  let gen = 0, past = false;
  const top = () => show.getBoundingClientRect().top + scrollY;
  const span = () => (show.offsetHeight - innerHeight) / items.length;
  const move = by => {
    const to = target + by;
    if (to >= items.length) leave(); else if (to >= 0) jump(to);
  };
  const jump = i => scrollTo({ top: top() + (i + .5) * span(), behavior: 'instant' });
  const play = (el, frames, o) => { const a = el.animate(frames, { fill: 'both', ...o }); running.push(a); return a; };
  const clear = () => { running.forEach(a => a.cancel()); running = []; };
  const lines = item => [item.querySelector('.project__index'), ...item.querySelector('.project__copy').children];
  // px each bracket travels to meet the other in the middle
  const reach = () => {
    const w = items[0].querySelector('.project__visual').offsetWidth;
    return w / 2 - left.offsetHeight * .02;
  };
  const doors = (from, to, o) => [
    play(left, [{ translate: from + 'px 0' }, { translate: to + 'px 0' }], o),
    play(right, [{ translate: -from + 'px 0' }, { translate: -to + 'px 0' }], o)
  ];

  // where an item's moving parts are right now; read it before clear()
  const grab = item => {
    const visual = item.querySelector('.project__visual'), img = visual.querySelector('img');
    const css = el => getComputedStyle(el), clip = css(visual).clipPath;
    return {
      visual, img, clip: clip === 'none' ? 'inset(-30% 0%)' : clip,
      scale: css(img).scale, filter: css(img).filter === 'none' ? 'brightness(1) sepia(0)' : css(img).filter,
      left: parseFloat(css(left).translate) || 0, right: parseFloat(css(right).translate) || 0,
      glow: [css(spark).opacity, css(spark).scale],
      lines: lines(item).map(el => [el, css(el).opacity, css(el).translate])
    };
  };
  const shut = (at, d, o, rise, fade) => {
    play(at.visual, [{ clipPath: at.clip }, { clipPath: 'inset(-30% 49%)' }], o);
    play(at.img, [{ scale: at.scale, filter: at.filter }, { scale: 'none', filter: 'brightness(1) sepia(0)' }], o);
    play(spark, [{ opacity: at.glow[0], scale: at.glow[1] }, { opacity: 0, scale: at.glow[1] }], o);
    at.lines.forEach(([el, opacity, translate], i) => play(el, [{ opacity, translate }, { opacity: 0, translate: `0 ${rise}px` }], fade(i)));
    return [
      play(left, [{ translate: at.left + 'px 0' }, { translate: d + 'px 0' }], o),
      play(right, [{ translate: at.right + 'px 0' }, { translate: -d + 'px 0' }], o)
    ];
  };

  /* On to design systems: the brackets shut, the light left on the seam travels across and becomes the scanner.
     The page moves underneath while the room is dark, so nothing is seen rushing past. */
  let leaving = null;   // the trip in progress; null once it lands or is called off
  const cancelTrip = () => {
    if (!leaving) return;
    const trip = leaving;
    leaving = null;
    trip.undo();
    clear();
    busy = false;
    onScroll();
  };
  addEventListener('popstate', cancelTrip);     // Back, Forward and in-page links
  addEventListener('hashchange', cancelTrip);
  async function leave() {
    if (leaving) return;
    history.pushState(null, '', '#design-systems');
    // a little way in, so the scanner is already on the interface when the lights come up
    const goTo = () => scrollTo({ top: scan.getBoundingClientRect().top + scrollY + Math.max(0, scan.offsetHeight - innerHeight) * .12, behavior: 'instant' });
    if (calm.matches) { goTo(); title.focus({ preventScroll: true }); return; }
    const cut = Object.assign(document.createElement('div'), { className: 'cut' }), light = document.createElement('i');
    cut.setAttribute('aria-hidden', 'true');
    document.body.append(cut, light);
    light.className = 'cut__light';
    const box = show.getBoundingClientRect();
    const here = show.classList.contains('show--on') && box.top < innerHeight * .4 && box.bottom > innerHeight * .8;
    const at = (x, y, h, lean = 0) => `translate(${x}px, ${y}px) rotate(${lean}rad) scaleY(${h / 100})`;
    const wait = a => a.finished.catch(() => {});
    let rise = [];
    const undo = () => { cut.remove(); light.remove(); rise.forEach(a => a.cancel()); };
    const trip = leaving = { undo };
    gen++;
    busy = true;
    try {
      let from = null;
      if (here && items[current]) {
        const at0 = grab(items[current]), v = at0.visual.getBoundingClientRect();
        from = [v.left + v.width / 2, v.top, v.height];
        clear();
        shut(at0, reach(), { duration: 460, easing: 'cubic-bezier(.65,0,.35,1)' }, -14, i => ({ duration: 280, delay: i * 18, easing: 'ease-in' }));
        light.animate([{ opacity: 0, transform: at(from[0], from[1] + from[2] / 2, 4) }, { opacity: 1, transform: at(...from) }], { duration: 300, delay: 300, easing: OUT, fill: 'both' });
        await wait(cut.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 420, easing: 'ease-in-out', fill: 'both' }));
      } else await wait(cut.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-in-out', fill: 'both' }));
      if (leaving !== trip) return;
      goTo();
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
      if (leaving !== trip) return;
      const b = scan.querySelector('.scan__beam i:last-child').getBoundingClientRect(), to = [b.left + 2, b.top, b.height, -Math.atan2(Math.max(0, b.width - 4), b.height)];
      const travel = light.animate(from
        ? [{ opacity: 1, transform: at(...from) }, { opacity: 1, transform: at(...to) }]
        : [{ opacity: 0, transform: at(to[0], to[1] + to[2] / 2, 4, to[3]) }, { opacity: 1, transform: at(...to) }],
        { duration: from ? 620 : 380, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' });
      const dawn = { duration: 620, delay: from ? 330 : 160, easing: 'ease-out', fill: 'both' };
      rise = [...scan.querySelector('.scan__copy').children].map((el, i) =>
        el.animate([{ opacity: 0, translate: '0 26px' }, { opacity: 1, translate: '0 0' }], { duration: 640, delay: dawn.delay + 60 + i * 70, easing: OUT, fill: 'backwards' }));
      const up = cut.animate([{ opacity: 1 }, { opacity: 0 }], dawn);
      await wait(travel);
      if (leaving !== trip) return;
      light.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both' });
      await Promise.all([wait(up), ...rise.map(wait)]);
    } finally {
      if (leaving === trip) {   // not called off: tidy up and land on the heading
        cut.remove(); light.remove();
        leaving = null;
        title.focus({ preventScroll: true });
        clear();
        busy = false;
        onScroll();
      }
    }
  }

  async function run(snap) {
    if (busy) return;
    busy = true;
    const mine = gen;
    while (current !== target && show.classList.contains('show--on')) {
      const d = reach(), old = items[current];
      if (old && !snap) {
        const at = grab(old);
        clear();
        const closing = shut(at, d, { duration: 300, easing: IN }, -18, i => ({ duration: 190, delay: i * 14, easing: IN }));
        await Promise.all(closing.map(a => a.finished)).catch(() => {});
        if (mine !== gen) return;
      }
      const now = target, item = items[now], visual = item.querySelector('.project__visual');
      const img = visual.querySelector('img');
      img.loading = 'eager';
      await Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 400))]);
      if (mine !== gen) return;
      current = now;
      clear();
      items.forEach((el, i) => el.classList.toggle('is-on', i === now));
      prev.setAttribute('aria-disabled', now === 0);
      next.setAttribute('aria-label', now === items.length - 1 ? 'Continue to design systems' : 'Next case');
      numbers.forEach((b, i) => i === now ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
      pin.style.setProperty('--glow', item.style.getPropertyValue('--tint'));
      const o = { duration: 950, delay: 70, easing: OUT };
      play(spark, [{ opacity: 0, scale: '.05 .5' }, { opacity: 1, scale: '.22 1', offset: .16 }, { opacity: 0, scale: '1.25 1' }], { duration: 720, easing: 'ease-out' });
      play(visual, [{ clipPath: 'inset(-30% 49%)' }, { clipPath: 'inset(-30% 0%)' }], o);
      play(img, [{ scale: 1.22, filter: 'brightness(1.45) sepia(.6)' }, { scale: 1, filter: 'brightness(1) sepia(0)' }], { duration: 1250, delay: 70, easing: OUT });
      lines(item).forEach((el, i) => play(el, [{ opacity: 0, translate: '-34px 0' }, { opacity: 1, translate: '0 0' }], { duration: 620, delay: 130 + i * 55, easing: OUT }));
      const open = doors(d, 0, o);
      if (snap) { running.forEach(a => a.finish()); snap = false; continue; }
      // a new target may interrupt the opening once it reads as open
      await Promise.race([Promise.all(open.map(a => a.finished)).catch(() => {}), new Promise(r => setTimeout(r, 560))]);
      if (mine !== gen) return;
    }
    busy = false;
  }

  let restoring = 0;
  const settle = (wait = 150) => {
    clearTimeout(restoring);
    restoring = setTimeout(() => { restoring = 0; onScroll(); }, wait);
  };
  // Back can restore the scroll smoothly, and it starts a beat after popstate
  addEventListener('popstate', () => { if (past) settle(500); });
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, () => {
    if (restoring) { clearTimeout(restoring); restoring = 0; }
  }, { passive: true }));

  function onScroll() {
    if (!show.classList.contains('show--on')) return;
    if (restoring) return settle();
    // off screen the stage keeps its case, so coming back to the same spot changes nothing
    const box = show.getBoundingClientRect();
    if (box.bottom <= 0) { past = true; return; }
    const snap = past && box.top < innerHeight;
    past = false;
    if (box.top >= innerHeight) return;
    const y = scrollY - top();
    if (!seen) { if (y < -innerHeight * .45) return; seen = true; }
    target = Math.max(0, Math.min(items.length - 1, Math.floor(y / span())));
    if (target !== current) run(snap);   // from below, the case is already there, not opening
  }

  function mode() {
    const on = big.matches && !calm.matches;
    gen++;
    clear();
    clearTimeout(restoring); restoring = 0;
    current = -1; seen = false; busy = false; past = false;
    show.style.setProperty('--n', items.length);
    show.classList.toggle('show--on', on);
    show.classList.toggle('show--rooms', !on);   // smaller screens: one lit room per case, opened by the scroll (css/motion.css)
    items.forEach(i => i.classList.remove('is-on'));
    show.querySelectorAll('.room__br').forEach(e => e.remove());
    if (on) return onScroll();
    items.forEach(i => i.querySelector('.project__visual').append(bracket('room__br room__br--l'), bracket('room__br room__br--r')));
  }

  items.forEach((item, i) => item.addEventListener('focusin', () => {
    if (show.classList.contains('show--on') && i !== target) jump(i);
  }));
  pin.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !show.classList.contains('show--on')) return;
    pin.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
    pin.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
  });
  addEventListener('keydown', e => {
    if (!/^Arrow(Left|Right)$/.test(e.key) || e.metaKey || e.ctrlKey || e.altKey || !show.classList.contains('show--on')) return;
    const r = show.getBoundingClientRect();
    if (r.top > 80 || r.bottom < innerHeight * .8) return;
    e.preventDefault();
    move(e.key === 'ArrowRight' ? 1 : -1);
  });
  addEventListener('scroll', onScroll, { passive: true });
  big.addEventListener('change', mode);
  calm.addEventListener('change', mode);
  mode();

  // coming back from a case: land on that same project, not on the first one
  const land = () => {
    const i = items.findIndex(el => el.id && '#' + el.id === location.hash);
    if (i > -1 && show.classList.contains('show--on')) { clearTimeout(restoring); restoring = 0; seen = true; jump(i); onScroll(); }
  };
  addEventListener('hashchange', land);
  // land now, and once more when everything has loaded, unless the reader has already moved on
  if (document.readyState !== 'complete') {
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const stop = () => { removeEventListener('load', late); inputs.forEach(t => removeEventListener(t, stop)); };
    const late = () => { stop(); land(); };
    addEventListener('load', late);
    inputs.forEach(t => addEventListener(t, stop, { passive: true }));
  }
  land();
})();

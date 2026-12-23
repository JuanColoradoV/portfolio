/* Motion tokens, shown by running them: real durations, real curves, one after another. */
// Exercise rows: the caption under each follows the choice. Not motion, so it runs for everyone.
document.querySelectorAll('.ex').forEach((ex) => ex.addEventListener('change', (e) => {
  const state = ex.parentElement.querySelector('.ds-state');
  if (state) state.textContent = e.target.nextElementSibling.textContent + ' selected';
}));

(() => {
  const list = document.querySelector('.ds-motion');
  if (!list || !list.animate) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let rows, again, run = [];
  // the tracks and the button are only made once motion is allowed
  const build = () => rows || (rows = [...list.children].map((li) => {
    const spec = li.querySelector('code').textContent.trim(), track = document.createElement('span'), dot = document.createElement('b');
    track.className = 'mo'; track.setAttribute('aria-hidden', 'true'); track.append(dot); li.append(track);
    return { dot, ms: spec.endsWith('ms') ? parseFloat(spec) : 360, curve: spec.startsWith('cubic') ? spec : 'cubic-bezier(0.33, 1, 0.68, 1)' };
  }));
  const play = () => {
    run.forEach((a) => a.cancel());
    if (calm.matches) return;
    let at = 0;
    run = rows.map(({ dot, ms, curve }) => {
      const a = dot.animate([{ transform: 'translateX(calc(-100% + 16px))' }, { transform: 'none' }], { duration: ms, delay: at, easing: curve, fill: 'backwards' });
      at += ms + 260;
      return a;
    });
  };
  const seen = new IntersectionObserver((e) => { if (e[0].isIntersecting && !calm.matches) { seen.disconnect(); play(); } }, { threshold: 0.6 });
  const sync = () => {
    if (calm.matches) {
      run.forEach((a) => a.cancel());
      if (again) again.hidden = true;
      return;
    }
    build();
    if (!again) {
      again = document.createElement('button');
      again.type = 'button'; again.className = 'mo-play'; again.textContent = 'Play again'; again.addEventListener('click', play);
      list.after(again);
      seen.observe(list);
    }
    again.hidden = false;
  };
  calm.addEventListener('change', sync);
  sync();
})();

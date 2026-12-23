/* Case pages: a small way back that stays with the reader, and in long cases a list of chapters.
   It waits until the opening is over and steps aside when "next case" or the footer is on screen. */
(() => {
  const dock = document.querySelector('.dock');
  if (!dock) return;
  const end = document.querySelector('.next-project') || document.querySelector('.footer, footer');
  let chapters = [...document.querySelectorAll('h2.case-section__heading[id], h2.case-section__title[id]')];
  if (!chapters.length) chapters = [...document.querySelectorAll('.hp-toc a[href^="#"], .ds-toc a[href^="#"]')]
    .map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  let button, panel, count, title, links = [], last, now = -1;

  const toggle = (open, refocus) => {
    if (!panel || open === !panel.hidden) return;
    panel.hidden = !open;
    button.setAttribute('aria-expanded', open);
    if (open) (links[Math.max(now, 0)]).focus({ preventScroll: true }), links[Math.max(now, 0)].scrollIntoView({ block: 'nearest' });
    else if (refocus) button.focus({ preventScroll: true });
  };

  // jump at once, then hold the position while late images change the page height; any input from the reader lets go
  const go = el => {
    const place = () => el.scrollIntoView({ block: 'start', behavior: 'instant' });
    const hold = new ResizeObserver(place);
    const free = () => { hold.disconnect(); ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => removeEventListener(t, free)); };
    place();
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    hold.observe(document.body);
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, free, { passive: true }));
    setTimeout(free, 2500);
  };

  if (chapters.length > 5) {
    dock.classList.add('dock--chapters');
    button = Object.assign(document.createElement('button'), { type: 'button', className: 'dock__toggle' });
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'dock-chapters');
    count = document.createElement('span');
    count.className = 'dock__count';
    count.textContent = `1/${chapters.length}`;
    title = Object.assign(document.createElement('span'), { className: 'dock__now' });
    const label = Object.assign(document.createElement('span'), { className: 'dock__label', textContent: 'Chapters ' });
    button.append(label, count, title);
    button.insertAdjacentHTML('beforeend', '<svg class="dock__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    panel = Object.assign(document.createElement('div'), { id: 'dock-chapters', className: 'dock__panel', hidden: true });
    const list = document.createElement('ol');
    links = chapters.map(el => {
      const title = (el.matches('h2') ? el : el.querySelector('h2') || el).textContent.trim().replace(/\.$/, '');
      const a = Object.assign(document.createElement('a'), { href: '#' + el.id, textContent: title });
      a.addEventListener('click', e => {
        if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault(); toggle(false); history.pushState(null, '', a.hash); go(el);
      });
      const li = document.createElement('li');
      li.append(a);
      list.append(li);
      return a;
    });
    panel.append(list);
    // on phones the bar keeps only "back" and the chapter, so the other ways out live in the sheet
    const out = Object.assign(document.createElement('div'), { className: 'dock__out' });
    [...dock.querySelectorAll(':scope > a')].forEach(a => out.append(a.cloneNode(true)));
    panel.append(out);
    dock.firstElementChild.after(button);
    dock.prepend(panel);
    title.textContent = links[0].textContent;
    button.addEventListener('click', () => toggle(panel.hidden));
    addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false, true); });
    addEventListener('pointerdown', e => { if (!dock.contains(e.target)) toggle(false); });
    dock.addEventListener('focusout', e => { if (e.relatedTarget && !dock.contains(e.relatedTarget)) toggle(false); });
  }

  const update = () => {
    const show = scrollY > innerHeight * .9 && !(end && end.getBoundingClientRect().top < innerHeight - 40);
    if (show !== last) {
      dock.classList.toggle('dock--on', last = show);
      document.body.classList.toggle('has-dock', show);
      if (!show) {
        // a hidden dock can't hold focus: hand it to the next case if that is on screen, else to the page
        if (dock.contains(document.activeElement)) {
          const to = end && end.matches('a') && end.getBoundingClientRect().top < innerHeight ? end : document.querySelector('main');
          if (to) { if (!to.matches('a')) to.tabIndex = -1; to.focus({ preventScroll: true }); }
        }
        toggle(false);
      }
    }
    if (!count) return;
    let i = -1;
    chapters.forEach((el, n) => { if (el.getBoundingClientRect().top < innerHeight * .45) i = n; });
    if (i === now) return;
    links[now]?.removeAttribute('aria-current');
    links[now = i]?.setAttribute('aria-current', 'true');
    count.textContent = `${Math.max(i + 1, 1)}/${chapters.length}`;
    title.textContent = links[Math.max(i, 0)].textContent;
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

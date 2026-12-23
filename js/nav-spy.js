/* Home page nav: marks the section in view so the [ ] bracket follows the reader. One item at a time. */
(function () {
  var links = {};
  document.querySelectorAll('.site-head nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var map = { top: 'work', work: 'work', 'design-systems': 'design-systems', more: 'work', 'brand-web': 'work', live: 'work', experience: 'experience', contact: 'contact' };
  var current = null;
  function set(key) {
    if (key === current || !links[key]) return;
    current = key;
    Object.keys(links).forEach(function (k) {
      if (k === key) links[k].setAttribute('aria-current', 'true'); else links[k].removeAttribute('aria-current');
    });
  }
  var sections = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function update() {
    var line = window.innerHeight * 0.4, active = 'work';
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) active = map[s.id]; });
    set(active);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

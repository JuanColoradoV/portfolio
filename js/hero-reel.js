/* Hero reel: silent, looping, and off entirely under prefers-reduced-motion (the poster still shows). */
(function () {
  var v = document.querySelector('.hero-reel');
  if (!v) return;
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  function apply() {
    if (mq.matches) {
      v.pause();
      v.removeAttribute('autoplay');
      v.preload = 'none';
      while (v.firstChild) v.removeChild(v.firstChild);
      v.load();
    }
  }
  apply();
  if (mq.addEventListener) mq.addEventListener('change', function () { if (mq.matches) apply(); });
})();

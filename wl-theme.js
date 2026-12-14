/* WishLink premium theme helper: reveal-on-scroll only. No app logic. */
(function () {
  if (!document.documentElement.classList.contains('wl-new')) return;
  var els = document.querySelectorAll(
    '.step,.feature,.postcard,.dcard,.faq details,.card,.wishbox,.dsec h2,.blogteaser h2'
  );
  if (!('IntersectionObserver' in window) || !els.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('wl-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  els.forEach(function (el, i) {
    el.classList.add('wl-reveal');
    el.style.transitionDelay = (Math.min(i % 4, 3) * 60) + 'ms';
    io.observe(el);
  });
  /* Safety: never leave content hidden */
  setTimeout(function () {
    els.forEach(function (el) { el.classList.add('wl-in'); });
  }, 3500);
})();

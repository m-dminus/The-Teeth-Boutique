/* The Teeth Boutique - interactions */
(function () {
  // Scroll reveal. It runs first, so nothing below can stop it. Until <html> has the rv-ready class,
  // main.css shows every .rv block on its own 2.5 s after the page appears; this file can run later
  // than that on a slow connection, and then it shows every block at once instead of hiding any again.
  var blocks = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && performance.now() < 2000) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });   // 0, not a fraction: a block many screens tall never reaches a fraction of itself
    blocks.forEach(function (el) { io.observe(el); });
  } else {
    blocks.forEach(function (el) { el.classList.add('in'); });
  }
  document.documentElement.classList.add('rv-ready');

  // Printing. Browsers print a closed <details> as its question alone, so every closed answer is opened
  // for the printout and closed again afterwards.
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details:not([open])').forEach(function (d) { d.setAttribute('data-print-open', ''); d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    document.querySelectorAll('details[data-print-open]').forEach(function (d) { d.open = false; d.removeAttribute('data-print-open'); });
  });

  // Mobile menu. Open, it covers the whole page, so the page behind it is made inert (it takes no
  // focus and screen readers skip it), focus moves to the close button, and when the menu closes
  // focus goes back to the menu button.
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  var close = document.querySelector('.mm-close');
  if (menu) menu.setAttribute('aria-modal', 'true');
  function setMenu(open) {
    if (!menu || menu.classList.contains('open') === open) return;
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el === menu || el.tagName === 'SCRIPT') return;
      if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
    if (open && close) close.focus();
    if (!open && toggle) toggle.focus();
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(true); });
  if (close) close.addEventListener('click', function () { setMenu(false); });
  if (menu) menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Current year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

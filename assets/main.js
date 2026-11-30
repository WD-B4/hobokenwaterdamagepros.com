(function () {
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-nav');
  if (!btn || !nav) { return; }
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.style.overflow = open ? 'hidden' : '';
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 960) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.documentElement.style.overflow = '';
    }
  });
})();

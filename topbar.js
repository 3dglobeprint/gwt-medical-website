/* Thin utility bar above the main nav. Include right after <body> (with topbar.css in <head>). */
(function () {
  var items = [
    { key: 'edu',    icon: 'education',    href: '#', hr: 'Tečajevi/Edukacije', en: 'Courses/Education' },
    { key: 'ifu',    icon: 'instructions', href: 'upute-i-protokoli.html', hr: 'Upute i protokoli',  en: 'Instructions & protocols' },
    { key: 'news',   icon: 'newsletter',   href: '#', hr: 'Newsletter',         en: 'Newsletter' },
    { key: 'signin', icon: 'account',      href: '#', hr: 'Prijavite se',       en: 'Sign in' }
  ];

  var bar = document.createElement('div');
  bar.className = 'topbar';
  bar.innerHTML = '<ul>' + items.map(function (it) {
    return '<li><a href="' + it.href + '" data-topbar="' + it.key + '">' +
      '<img src="brand_assets/topbar/' + it.icon + '.png" alt="" />' +
      '<span></span></a></li>';
  }).join('') + '</ul>';
  document.body.insertBefore(bar, document.body.firstChild);

  function applyLang() {
    var lang = (document.documentElement.lang || 'hr').slice(0, 2) === 'en' ? 'en' : 'hr';
    items.forEach(function (it) {
      var a = bar.querySelector('[data-topbar="' + it.key + '"]');
      a.querySelector('span').textContent = it[lang];
      a.setAttribute('aria-label', it[lang]);
      a.title = it[lang];
    });
  }
  applyLang();
  new MutationObserver(applyLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  var root = document.documentElement, hidden = null;
  function onScroll() {
    var h = window.scrollY > 4;
    if (h !== hidden) { hidden = h; root.classList.toggle('topbar-hidden', h); }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ALYA & CO. : comportements communs à toutes les pages. */
(function () {
  'use strict';

  /* Apparition des sections : déclenchée dès que le bloc entre à l'écran
     (l'observateur de chaque page attend 15 % du bloc, ce qui laisse de grands vides). */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Cartes et blocs répétés : apparition en cascade, même s'ils n'ont pas la classe .reveal */
  var CASCADE = '.product-card, .review-card, .blog-card, .value-item, .values-grid > *, .faq-item, .impact-item, .timeline-item';
  document.querySelectorAll(CASCADE).forEach(function (el) {
    if (!el.classList.contains('reveal') && !el.closest('.reveal')) el.classList.add('m-in');
  });
  /* Décalage progressif entre éléments voisins (max 6 pas) */
  var seen = new Set();
  document.querySelectorAll('.reveal, .m-in').forEach(function (el) {
    var parent = el.parentElement; if (!parent || seen.has(parent)) return; seen.add(parent);
    var k = 0;
    Array.prototype.forEach.call(parent.children, function (c) {
      if (c.classList.contains('reveal') || c.classList.contains('m-in')) { c.style.setProperty('--i', Math.min(k, 6)); k++; }
    });
  });
  var reveals = document.querySelectorAll('.reveal, .m-in');
  if (reveals.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
      }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* Vidéo d'accueil : pas de lecture automatique si l'utilisateur préfère moins de mouvement. */
  if (reduce) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
  }

  /* Barre "Ajouter au panier" fixe sur mobile, sur les fiches produits. */
  var atc = document.querySelector('.product-hero .btn-atc');
  var title = document.querySelector('.product-hero .product-title');
  var price = document.querySelector('.product-hero .price-main');
  if (atc && title && price && 'IntersectionObserver' in window) {
    var bar = document.createElement('div');
    bar.className = 'sticky-atc';
    bar.setAttribute('aria-hidden', 'true');
    var info = document.createElement('div');
    info.className = 'sticky-atc-info';
    var n = document.createElement('div');
    n.className = 'sticky-atc-name';
    n.textContent = (title.innerText || title.textContent).replace(/\s+/g, ' ').trim();
    var p = document.createElement('div');
    p.className = 'sticky-atc-price';
    info.appendChild(n); info.appendChild(p);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sticky-atc-btn';
    b.tabIndex = -1;
    b.textContent = atc.textContent.trim();
    b.addEventListener('click', function () { atc.click(); });
    bar.appendChild(info); bar.appendChild(b);
    document.body.appendChild(bar);
    document.body.classList.add('has-sticky-atc');

    var syncPrice = function () { p.textContent = price.textContent.trim(); };
    syncPrice();
    new MutationObserver(syncPrice).observe(price, { childList: true, characterData: true, subtree: true });

    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting || entries[0].boundingClientRect.top > 0;
      bar.classList.toggle('show', !visible);
    }).observe(atc);
  }

  /* Navigation : cachée en descendant, visible en remontant */
  var nav = document.querySelector('nav');
  if (nav && !reduce) {
    var lastY = window.scrollY, ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        nav.classList.toggle('nav-scrolled', y > 10);
        var menuOpen = document.querySelector('.mobile-nav.open, .mobile-nav.active, body.menu-open');
        if (!menuOpen && y > 400 && y > lastY + 4) nav.classList.add('nav-hidden');
        else if (y < lastY - 4 || y < 400) nav.classList.remove('nav-hidden');
        lastY = y; ticking = false;
      });
    }, { passive: true });
  }
})();

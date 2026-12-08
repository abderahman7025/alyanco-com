/* ALYA & CO. : comportements communs à toutes les pages. */
(function () {
  'use strict';

  /* Apparition des sections : déclenchée dès que le bloc entre à l'écran
     (l'observateur de chaque page attend 15 % du bloc, ce qui laisse de grands vides). */
  var reveals = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
})();

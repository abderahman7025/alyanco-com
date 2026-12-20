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

/* ── Insécables ─────────────────────────────────────────────────────────
   Prix (« 6,30 € »), délais (« (24–48 h) », « 3–5 jours ouvrés »),
   pourcentages (« −14 % »), notes (« 4,9/5 », « 4,8★ ») et dates ne doivent
   jamais être coupés sur deux lignes : s'il manque de place, l'élément entier
   passe à la ligne. On les entoure d'un <span class="nw"> (white-space: nowrap),
   y compris dans les textes ajoutés après coup (traductions, panier, tiroir). */
(function () {
  'use strict';
  if (!window.MutationObserver || !document.createTreeWalker) return;
  var MONTHS = 'janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|' +
    'january|february|march|april|june|july|august|september|october|november|december|' +
    'januar|februar|märz|juni|juli|oktober|dezember|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|' +
    'gennaio|febbraio|aprile|maggio|giugno|luglio|settembre|ottobre|dicembre|janeiro|fevereiro|março|maio|junho|julho|setembro|outubro|novembro|dezembro|' +
    'januari|februari|maart|mei|augustus';
  var UNITS = 'heures ouvrées|jours ouvrés|jours|business hours|business days|days|hours|werkuren|werkdagen|dagen|' +
    'Werkstunden|Werktage|Tage|ore lavorative|giorni lavorativi|giorni|h úteis|dias úteis|dias|h hábiles|días hábiles|días|minutes|minuti|minutos|Minuten|minuten|h|u|j';
  var RE = new RegExp(
    '\\(\\d+\\s?[–-]\\s?\\d+[^()]{0,28}\\)' +                                  // (24–48 h)
    '|\\d+\\s?[–-]\\s?\\d+(?:\\s?(?:' + UNITS + ')(?![\\wÀ-ÿ]))?' +             // 48–72 h, 3–5 jours ouvrés
    '|[−-]?\\s?\\d+(?:[.,]\\d+)?\\s?%' +                                       // −14 %
    '|€\\s?\\d+(?:[.,]\\d{1,2})?|\\d+(?:[  .]\\d{3})*(?:[.,]\\d{1,2})?\\s?€' + // 6,30 € / €45
    '|\\d[.,]\\d\\s?\\/\\s?5|\\d[.,]\\d\\s?★' +                                // 4,9/5, 4,8★
    '|\\b\\d{1,2}(?:er)?\\s(?:' + MONTHS + ')\\s\\d{4}|\\b(?:' + MONTHS + ')\\s\\d{4}', // 18 décembre 2026, Mars 2026
    'gi');
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|SELECT|OPTION|TITLE|SVG|CODE|PRE)$/;

  function css() {
    if (document.getElementById('nw-css')) return;
    var s = document.createElement('style');
    s.id = 'nw-css';
    s.textContent = '.nw{white-space:nowrap;}';
    document.head.appendChild(s);
  }

  function wrapText(node) {
    var el = node.parentNode;
    if (!el || el.nodeType !== 1) return;
    if (SKIP.test(el.nodeName.toUpperCase()) || (el.classList && el.classList.contains('nw')) || el.isContentEditable) return;
    if (el.closest && el.closest('svg,.nw,[contenteditable="true"]')) return;
    var text = node.data;
    RE.lastIndex = 0;
    if (!RE.test(text)) return;
    RE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m;
    while ((m = RE.exec(text))) {
      if (!m[0]) { RE.lastIndex++; continue; }
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var span = document.createElement('span');
      span.className = 'nw';
      span.textContent = m[0];
      frag.appendChild(span);
      last = m.index + m[0].length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    // Dans un conteneur flex ou grid, chaque morceau deviendrait un bloc séparé
    // (phrase éclatée en colonnes) : on garde la phrase d'un seul tenant.
    var d = getComputedStyle(el).display;
    if (/flex|grid/.test(d)) {
      var host = document.createElement('span');
      host.className = 'nw-host';
      host.appendChild(frag);
      el.replaceChild(host, node);
      return;
    }
    el.replaceChild(frag, node);
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) { wrapText(root); return; }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName.toUpperCase())) return;
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(wrapText);
  }

  function start() {
    css();
    scan(document.body);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') wrapText(m.target);
        else m.addedNodes.forEach(scan);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

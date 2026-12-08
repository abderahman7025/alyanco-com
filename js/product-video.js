/* Vidéo produit dans la galerie des fiches produits.
 * Un bouton .gallery-thumb-video[data-video][data-poster] dans .gallery-thumbs
 * remplace l'image principale par la vidéo ; les autres vignettes remettent l'image. */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.gallery-main-wrap video{width:80%;max-height:420px;object-fit:contain;border-radius:4px;background:transparent}' +
    '.gallery-thumb-video{position:relative}' +
    '.gallery-thumb-video::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-40%,-50%);' +
    'border-style:solid;border-width:9px 0 9px 15px;border-color:transparent transparent transparent #fff;' +
    'filter:drop-shadow(0 1px 3px rgba(0,0,0,.45));pointer-events:none}';
  document.head.appendChild(css);

  function wrapOf(el) { return el.closest('.product-hero-image').querySelector('.gallery-main-wrap'); }

  function showVideo(btn) {
    var wrap = wrapOf(btn);
    var img = wrap.querySelector('img');
    var vid = wrap.querySelector('video');
    if (!vid) {
      vid = document.createElement('video');
      vid.muted = true; vid.loop = true; vid.playsInline = true; vid.autoplay = true;
      vid.setAttribute('playsinline', ''); vid.setAttribute('preload', 'metadata');
      vid.poster = btn.getAttribute('data-poster') || '';
      vid.src = btn.getAttribute('data-video');
      wrap.appendChild(vid);
    }
    if (img) img.style.display = 'none';
    vid.style.display = '';
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
    btn.closest('.gallery-thumbs').querySelectorAll('.gallery-thumb').forEach(function (t) { t.classList.remove('active'); });
    btn.classList.add('active');
  }

  function showImage(btn) {
    var wrap = wrapOf(btn);
    var vid = wrap.querySelector('video');
    var img = wrap.querySelector('img');
    if (vid) { vid.pause(); vid.style.display = 'none'; }
    if (img) img.style.display = '';
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.gallery-thumb');
    if (!btn || !btn.closest('.gallery-thumbs')) return;
    if (btn.classList.contains('gallery-thumb-video')) { e.preventDefault(); showVideo(btn); }
    else showImage(btn);
  });
})();

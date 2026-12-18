// ALYA & CO. — Système de panier (localStorage)

const CART_KEY = 'alyanco_cart';

/* ── Noms produits traduits ── */
var PRODUCT_NAMES = {
  fr: {
    'brosse-siwak':       'Brosse à dents Siwak Rechargeable',
    'tetes-recharges':    'Têtes-recharges Siwak Bio',
    'dentifrice-siwak':   'Dentifrice Siwak en Poudre',
    'pack-siwak-complet': 'Pack Brosse Siwak Complet',
    'gant-corps':         'Gant Exfoliant Corps — Soie de Mûrier',
    'gant-visage':        'Gant Exfoliant Visage — Soie de Mûrier',
    'pack-1an-full-body': 'Pack 1 An Full Body',
    'chouchou-soie':      'Chouchou Soie de Mûrier',
    'pack-tetes-x3':      'Pack Têtes-recharges Siwak Bio ×3',
    'pack-dentifrice-3m': 'Pack Dentifrices Siwak en Poudre (3 mois)'
  },
  en: {
    'brosse-siwak':       'Rechargeable Siwak Toothbrush',
    'tetes-recharges':    'Siwak Bio Replacement Heads',
    'dentifrice-siwak':   'Siwak Powder Toothpaste',
    'pack-siwak-complet': 'Complete Siwak Brush Pack',
    'gant-corps':         'Body Exfoliating Glove — Mulberry Silk',
    'gant-visage':        'Face Exfoliating Glove — Mulberry Silk',
    'pack-1an-full-body': '1-Year Full Body Pack',
    'chouchou-soie':      'Mulberry Silk Hair Scrunchie',
    'pack-tetes-x3':      'Siwak Bio Replacement Heads ×3',
    'pack-dentifrice-3m': 'Siwak Powder Toothpaste Pack (3 months)'
  },
  nl: {
    'brosse-siwak':       'Oplaadbare Siwak Tandenborstel',
    'tetes-recharges':    'Siwak Bio Opzetborstels',
    'dentifrice-siwak':   'Siwak Tandenpoets in Poedervorm',
    'pack-siwak-complet': 'Compleet Siwak Borstel Pakket',
    'gant-corps':         'Lichaam Exfoliërende Handschoen — Moerbeizijde',
    'gant-visage':        'Gezicht Exfoliërende Handschoen — Moerbeizijde',
    'pack-1an-full-body': '1 Jaar Full Body Pakket',
    'chouchou-soie':      'Moerbeizijden Haarelastiek',
    'pack-tetes-x3':      'Siwak Bio Opzetborstels Pakket ×3',
    'pack-dentifrice-3m': 'Siwak Tandenpoets Pakket (3 maanden)'
  },
  de: {
    'brosse-siwak':       'Wiederaufladbare Siwak-Zahnbürste',
    'tetes-recharges':    'Bio-Siwak-Ersatzköpfe',
    'dentifrice-siwak':   'Siwak-Zahnpulver',
    'pack-siwak-complet': 'Komplettes Siwak-Zahnbürsten-Set',
    'gant-corps':         'Körper-Peeling-Handschuh — Maulbeerseide',
    'gant-visage':        'Gesichts-Peeling-Handschuh — Maulbeerseide',
    'pack-1an-full-body': '1-Jahres Full-Body-Set',
    'chouchou-soie':      'Maulbeerseide Haargummi',
    'pack-tetes-x3':      'Bio-Siwak-Ersatzköpfe Set ×3',
    'pack-dentifrice-3m': 'Siwak-Zahnpulver Set (3 Monate)'
  },
  it: {
    'brosse-siwak':       'Spazzolino Siwak Ricaricabile',
    'tetes-recharges':    'Testine Siwak Bio di Ricambio',
    'dentifrice-siwak':   'Dentifricio Siwak in Polvere',
    'pack-siwak-complet': 'Pack Spazzolino Siwak Completo',
    'gant-corps':         'Guanto Esfoliante Corpo — Seta di Gelso',
    'gant-visage':        'Guanto Esfoliante Viso — Seta di Gelso',
    'pack-1an-full-body': 'Pack 1 Anno Full Body',
    'chouchou-soie':      'Elastico per Capelli in Seta di Gelso',
    'pack-tetes-x3':      'Pack Testine Siwak Bio di Ricambio ×3',
    'pack-dentifrice-3m': 'Pack Dentifrici Siwak in Polvere (3 mesi)'
  },
  pt: {
    'brosse-siwak':       'Escova de Dentes Siwak Recarregável',
    'tetes-recharges':    'Cabeças de Substituição Siwak Bio',
    'dentifrice-siwak':   'Dentífrico Siwak em Pó',
    'pack-siwak-complet': 'Pack Escova Siwak Completo',
    'gant-corps':         'Luva Esfoliante Corpo — Seda de Amoreira',
    'gant-visage':        'Luva Esfoliante Rosto — Seda de Amoreira',
    'pack-1an-full-body': 'Pack 1 Ano Full Body',
    'chouchou-soie':      'Elástico de Seda de Amoreira',
    'pack-tetes-x3':      'Pack Cabeças de Substituição Siwak Bio ×3',
    'pack-dentifrice-3m': 'Pack Dentífricos Siwak em Pó (3 meses)'
  },
  es: {
    'brosse-siwak':       'Cepillo de Dientes Siwak Recargable',
    'tetes-recharges':    'Cabezales de Recambio Siwak Bio',
    'dentifrice-siwak':   'Dentífrico Siwak en Polvo',
    'pack-siwak-complet': 'Pack Cepillo Siwak Completo',
    'gant-corps':         'Guante Exfoliante Cuerpo — Seda de Morera',
    'gant-visage':        'Guante Exfoliante Rostro — Seda de Morera',
    'pack-1an-full-body': 'Pack 1 Año Full Body',
    'chouchou-soie':      'Coletero de Seda de Morera',
    'pack-tetes-x3':      'Pack Cabezales de Recambio Siwak Bio ×3',
    'pack-dentifrice-3m': 'Pack Dentífricos Siwak en Polvo (3 meses)'
  }
};

/* ── Traductions notification panier ── */
var CART_NOTIF_T = {
  fr: { added: 'Ajouté au panier',           view: 'Voir le panier' },
  en: { added: 'Added to cart',              view: 'View cart' },
  nl: { added: 'Toegevoegd aan winkelwagen', view: 'Winkelwagen bekijken' },
  de: { added: 'In den Warenkorb gelegt',    view: 'Warenkorb ansehen' },
  it: { added: 'Aggiunto al carrello',       view: 'Vedi carrello' },
  pt: { added: 'Adicionado ao carrinho',     view: 'Ver carrinho' },
  es: { added: 'Añadido al carrito',         view: 'Ver carrito' }
};

const PRODUCTS = {
  // poids réels en grammes (source : Shopify)
  'brosse-siwak':       { name: 'Brosse à dents Siwak Rechargeable',       price: 12.99, oldPrice: 15.99, weight: 60,  image: '/images/produits/brosse-siwak.webp' },
  'tetes-recharges':    { name: 'Têtes-recharges Siwak Bio',                price: 6.99,  oldPrice: 8.99,  weight: 10,  image: '/images/produits/tetes-recharges.webp' },
  'dentifrice-siwak':   { name: 'Dentifrice Siwak en Poudre',               price: 5.99,  oldPrice: 7.99,  weight: 75,  image: '/images/produits/dentifrice-siwak.webp' },
  'pack-siwak-complet': { name: 'Pack Brosse Siwak Complet',                price: 24.99, oldPrice: 32.99, weight: 320, image: '/images/produits/pack-siwak-complet.webp' },
  'gant-corps':         { name: 'Gant Exfoliant Corps — Soie de Mûrier',    price: 21.59, oldPrice: 35.99, weight: 63,  image: '/images/produits/gant-corps.webp' },
  'gant-visage':        { name: 'Gant Exfoliant Visage — Soie de Mûrier',   price: 13.19, oldPrice: 21.99, weight: 18,  image: '/images/produits/gant-visage.webp' },
  'pack-1an-full-body': { name: 'Pack 1 An Full Body',                      price: 29.99, oldPrice: 57.98, weight: 81,  image: '/images/produits/pack-1an-full-body.webp' },
  'chouchou-soie':      { name: 'Chouchou Soie de Mûrier',                  price: 5.39,  oldPrice: 8.99,  weight: 15,  image: '/images/produits/chouchou-soie.webp' },
  'pack-tetes-x3':      { name: 'Pack Têtes-recharges Siwak Bio X3',        price: 17.99, oldPrice: 26.99, weight: 30,  image: '/images/pack-tetes.jpg' },
  'pack-dentifrice-3m': { name: 'Pack Dentifrices Siwak en Poudre (3mois)', price: 15.99, oldPrice: 23.99, weight: 225, image: '/images/pack-dentifrice.png' },
  'sac-cadeau':         { name: 'Sac cadeau ALYA & CO.',                    price: 1.39,  weight: 30,   image: '/images/sac-cadeau.jpg' },
};

// Prix en vigueur (modifiables depuis l'admin), chargés par <script src="/api/prices">.
// Les valeurs ci-dessus ne servent que si ce chargement échoue.
(function () {
  var live = window.ALYA_PRICES;
  if (!live) return;
  Object.keys(live).forEach(function (id) {
    var p = PRODUCTS[id], l = live[id];
    if (!p || !l || typeof l.price !== 'number') return;
    p.price = l.price;
    if (typeof l.old === 'number') p.oldPrice = l.old; else delete p.oldPrice;
  });
})();

// ── Livraison et paiement : source unique = api/_shipping.js ──────────
// Les valeurs arrivent par <script src="/api/prices"> (window.ALYA_SHIPPING).
// La copie ci-dessous ne sert QUE si ce chargement échoue : ne pas la modifier
// sans modifier api/_shipping.js à l'identique.
var SHIP = window.ALYA_SHIPPING || {
  freeThreshold: 45,
  freeCarrier: 'mondial-relay',
  dispatch: '24–48 h',
  carriers: {
    'mondial-relay': { name: 'Mondial Relay', mode: 'point relais', delay: '48–72 h',
      grid: [[150,4.15],[250,4.15],[500,4.49],[1000,5.99],[2000,7.99],[5000,15.99],[10000,15.99],[20000,25.99],[30000,25.99]] },
    'colissimo': { name: 'Colissimo', mode: 'domicile', delay: '24–48 h',
      grid: [[250,6.30],[500,7.59],[750,9.29],[1000,9.59],[2000,11.19],[5000,17.39],[10000,25.29],[15000,31.99],[20000,35.99],[25000,37.99],[30000,39.59]] }
  },
  payment: { cards: ['Visa', 'Mastercard', 'American Express', 'CB'], wallets: false }
};
var FREE_SHIPPING_THRESHOLD = SHIP.freeThreshold;
var MONDIAL_RELAY_TARIFS = SHIP.carriers['mondial-relay'].grid;
var COLISSIMO_TARIFS = SHIP.carriers['colissimo'].grid;

/* Frais pour un poids et un sous-total donnés (même règle que le serveur) */
function shippingCostFor(carrier, weight, subtotal) {
  if (carrier !== 'colissimo') carrier = 'mondial-relay';
  if (carrier === SHIP.freeCarrier && subtotal >= SHIP.freeThreshold) return 0;
  var grid = SHIP.carriers[carrier].grid;
  for (var j = 0; j < grid.length; j++) {
    if (weight <= grid[j][0]) return grid[j][1];
  }
  return grid[grid.length - 1][1];
}

function fmtEUR(n) {
  return n.toFixed(2).replace('.', ',') + ' €';
}

function getCartTotalWeight() {
  return getCartItems().reduce(function(sum, i) {
    var p = PRODUCTS[i.id];
    return sum + (p ? p.weight * i.qty : 0);
  }, 0);
}

function getSelectedCarrier() {
  return localStorage.getItem('alyanco_carrier') || 'mondial-relay';
}

function setSelectedCarrier(carrier) {
  localStorage.setItem('alyanco_carrier', carrier);
}

function getShippingCost(carrier) {
  carrier = carrier || getSelectedCarrier();
  return shippingCostFor(carrier, getCartTotalWeight(), getCartSubtotal());
}

function getCart() {
  try {
    var raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    // Nettoyer les IDs qui n'existent plus dans PRODUCTS
    var clean = raw.filter(function(i){ return i && i.id && PRODUCTS[i.id]; });
    if (clean.length !== raw.length) {
      localStorage.setItem(CART_KEY, JSON.stringify(clean));
    }
    return clean;
  } catch(e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty) {
  qty = qty || 1;
  if (!PRODUCTS[productId]) return;
  const cart = getCart();
  const existing = cart.find(function(i){ return i.id === productId; });
  if (existing) { existing.qty += qty; }
  else { cart.push({ id: productId, qty: qty }); }
  saveCart(cart);
  openCartDrawer();
}

function removeFromCart(productId) {
  saveCart(getCart().filter(function(i){ return i.id !== productId; }));
}

function setQty(productId, qty) {
  var cart = getCart();
  var item = cart.find(function(i){ return i.id === productId; });
  if (item) { item.qty = Math.max(1, parseInt(qty) || 1); saveCart(cart); }
}

function getCartItems() {
  var lang = localStorage.getItem('alya_lang') || 'fr';
  var names = PRODUCT_NAMES[lang] || PRODUCT_NAMES.fr;
  return getCart().map(function(item) {
    var p = PRODUCTS[item.id];
    if (!p) return null;
    var name = names[item.id] || p.name;
    return { id: item.id, qty: item.qty, name: name, price: p.price, oldPrice: p.oldPrice, image: p.image, total: p.price * item.qty };
  }).filter(Boolean);
}

function getCartSubtotal() {
  return getCartItems().reduce(function(sum, i){ return sum + i.total; }, 0);
}

function getCartCount() {
  return getCart().reduce(function(sum, i){ return sum + i.qty; }, 0);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function updateCartBadge() {
  var count = getCartCount();
  document.querySelectorAll('.cart-badge').forEach(function(badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

/* ── Textes livraison / paiement (fiche produit, tiroir, panier) ── */
var SHIP_T = {
  fr: { plus: '+ {p} de livraison {c}', from: 'offerte dès {t} d\'achat', free_now: 'Livraison {c} offerte', alt: 'ou {c} à domicile : {p}',
        total: 'Total estimé', ship_lbl: 'Livraison estimée ({c})', free: 'Offerte', subtotal: 'Sous-total',
        rem: 'Plus que {a} pour la livraison {c} offerte', pay: 'Paiement sécurisé', delay: 'livré en {d} en point relais',
        empty: 'Votre panier est vide', remove: 'Retirer', title: 'Mon Panier', order: 'Commander →', cont: 'Continuer mes achats', col_note: 'La livraison offerte s\'applique uniquement à {m}.', tot_line: 'Total estimé : {v}' },
  en: { plus: '+ {p} {c} shipping', from: 'free from {t}', free_now: 'Free {c} shipping', alt: 'or {c} home delivery: {p}',
        total: 'Estimated total', ship_lbl: 'Estimated shipping ({c})', free: 'Free', subtotal: 'Subtotal',
        rem: '{a} away from free {c} shipping', pay: 'Secure payment', delay: 'delivered in {d} to a pickup point',
        empty: 'Your cart is empty', remove: 'Remove', title: 'My Cart', order: 'Checkout →', cont: 'Continue shopping', col_note: 'Free shipping applies to {m} only.', tot_line: 'Estimated total: {v}' },
  nl: { plus: '+ {p} verzendkosten {c}', from: 'gratis vanaf {t}', free_now: 'Gratis verzending {c}', alt: 'of {c} thuisbezorging: {p}',
        total: 'Geschat totaal', ship_lbl: 'Geschatte verzending ({c})', free: 'Gratis', subtotal: 'Subtotaal',
        rem: 'Nog {a} voor gratis verzending {c}', pay: 'Veilig betalen', delay: 'geleverd in {d} bij een afhaalpunt',
        empty: 'Je winkelwagen is leeg', remove: 'Verwijderen', title: 'Mijn winkelwagen', order: 'Bestellen →', cont: 'Verder winkelen', col_note: 'Gratis verzending geldt alleen voor {m}.', tot_line: 'Geschat totaal: {v}' },
  de: { plus: '+ {p} Versand {c}', from: 'kostenlos ab {t}', free_now: 'Kostenloser Versand mit {c}', alt: 'oder {c} Hauszustellung: {p}',
        total: 'Geschätzte Summe', ship_lbl: 'Geschätzter Versand ({c})', free: 'Kostenlos', subtotal: 'Zwischensumme',
        rem: 'Noch {a} bis zum kostenlosen Versand mit {c}', pay: 'Sichere Zahlung', delay: 'Lieferung in {d} an einen Abholpunkt',
        empty: 'Ihr Warenkorb ist leer', remove: 'Entfernen', title: 'Mein Warenkorb', order: 'Zur Kasse →', cont: 'Weiter einkaufen', col_note: 'Kostenloser Versand gilt nur für {m}.', tot_line: 'Geschätzte Summe: {v}' },
  it: { plus: '+ {p} di spedizione {c}', from: 'gratuita da {t}', free_now: 'Spedizione {c} gratuita', alt: 'oppure {c} a domicilio: {p}',
        total: 'Totale stimato', ship_lbl: 'Spedizione stimata ({c})', free: 'Gratuita', subtotal: 'Subtotale',
        rem: 'Ancora {a} per la spedizione {c} gratuita', pay: 'Pagamento sicuro', delay: 'consegna in {d} in punto di ritiro',
        empty: 'Il tuo carrello è vuoto', remove: 'Rimuovi', title: 'Il mio carrello', order: 'Ordina →', cont: 'Continua gli acquisti', col_note: 'La spedizione gratuita vale solo per {m}.', tot_line: 'Totale stimato: {v}' },
  pt: { plus: '+ {p} de envio {c}', from: 'grátis a partir de {t}', free_now: 'Envio {c} grátis', alt: 'ou {c} ao domicílio: {p}',
        total: 'Total estimado', ship_lbl: 'Envio estimado ({c})', free: 'Grátis', subtotal: 'Subtotal',
        rem: 'Faltam {a} para o envio {c} grátis', pay: 'Pagamento seguro', delay: 'entregue em {d} num ponto de recolha',
        empty: 'O seu carrinho está vazio', remove: 'Remover', title: 'O meu carrinho', order: 'Encomendar →', cont: 'Continuar a comprar', col_note: 'O envio grátis aplica-se apenas a {m}.', tot_line: 'Total estimado: {v}' },
  es: { plus: '+ {p} de envío {c}', from: 'gratis desde {t}', free_now: 'Envío {c} gratis', alt: 'o {c} a domicilio: {p}',
        total: 'Total estimado', ship_lbl: 'Envío estimado ({c})', free: 'Gratis', subtotal: 'Subtotal',
        rem: 'Faltan {a} para el envío {c} gratis', pay: 'Pago seguro', delay: 'entregado en {d} en punto de recogida',
        empty: 'Tu carrito está vacío', remove: 'Quitar', title: 'Mi carrito', order: 'Pedir →', cont: 'Seguir comprando', col_note: 'El envío gratis solo se aplica a {m}.', tot_line: 'Total estimado: {v}' }
};

function _shipT() {
  var lang = localStorage.getItem('alya_lang') || 'fr';
  return SHIP_T[lang] || SHIP_T.fr;
}

function _fill(str, vals) {
  return str.replace(/\{(\w)\}/g, function (m, k) { return vals[k] !== undefined ? vals[k] : m; });
}

/* Logos/noms des moyens de paiement réellement actifs (voir api/_shipping.js) */
function paymentBadgesHTML() {
  _injectShipCSS();
  var pay = SHIP.payment || { cards: [], wallets: false };
  var names = (pay.cards || []).slice();
  if (pay.wallets) names.push('Apple Pay', 'Google Pay');
  if (!names.length) return '';
  return '<div class="pay-badges"><span class="pay-badges-lbl">🔒 ' + _shipT().pay + '</span>' +
    names.map(function (n) { return '<span class="pay-badge">' + n + '</span>'; }).join('') + '</div>';
}

function _injectShipCSS() {
  if (document.getElementById('ship-estimate-css')) return;
  var s = document.createElement('style');
  s.id = 'ship-estimate-css';
  s.textContent = [
    '.product-price-wrap{flex-wrap:wrap;}',
    '.ship-estimate{flex-basis:100%;margin-top:12px;font-family:var(--font-sans,system-ui,sans-serif);font-size:13px;line-height:1.55;color:var(--mid,#6B5B4E);}',
    '.ship-estimate strong{color:var(--dark,#1C1612);font-weight:600;}',
    '.ship-estimate .ship-free{color:#4a7c59;font-weight:600;}',
    '.ship-estimate .ship-alt{display:block;font-size:12px;color:var(--light,#A8958A);}',
    '.pay-badges{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin-top:12px;}',
    '.pay-badges-lbl{flex-basis:100%;text-align:center;font-size:11px;color:var(--mid,#6B5B4E);letter-spacing:.04em;}',
    '.pay-badge{font-family:var(--font-sans,system-ui,sans-serif);font-size:10px;font-weight:600;letter-spacing:.04em;color:var(--dark,#1C1612);border:1px solid rgba(184,151,90,0.35);background:#fff;padding:3px 7px;border-radius:3px;line-height:1.3;}'
  ].join('');
  document.head.appendChild(s);
}

/* ── Fiche produit : frais de livraison et total estimé sous le prix ── */
function renderProductShipping() {
  var m = window.location.pathname.match(/\/produits\/([a-z0-9-]+?)(?:\.html)?\/?$/);
  if (!m || !PRODUCTS[m[1]]) return;
  var id = m[1], p = PRODUCTS[id];
  var wrap = document.querySelector('.product-price-wrap');
  if (!wrap) return;
  _injectShipCSS();
  var box = wrap.querySelector('.ship-estimate');
  if (!box) {
    box = document.createElement('div');
    box.className = 'ship-estimate';
    wrap.appendChild(box);
  }
  var qtyEl = document.getElementById('qty');
  var qty = qtyEl ? (parseInt(qtyEl.value, 10) || 1) : 1;
  var sub = p.price * qty, w = p.weight * qty;
  var mr = SHIP.carriers['mondial-relay'], col = SHIP.carriers['colissimo'];
  var mrCost = shippingCostFor('mondial-relay', w, sub);
  var colCost = shippingCostFor('colissimo', w, sub);
  var T = _shipT();
  var html;
  if (mrCost === 0) {
    html = '<span class="ship-free">✓ ' + _fill(T.free_now, { c: mr.name }) + '</span> · ' + _fill(T.delay, { d: mr.delay });
  } else {
    html = '<strong>' + _fill(T.plus, { p: fmtEUR(mrCost), c: mr.name }) + '</strong> · ' +
      _fill(T.from, { t: fmtEUR(SHIP.freeThreshold).replace(',00', '') }) +
      '<br>' + _fill(T.tot_line, { v: '<strong>' + fmtEUR(sub + mrCost) + '</strong>' }) + ' (' + _fill(T.delay, { d: mr.delay }) + ')';
  }
  html += '<span class="ship-alt">' + _fill(T.alt, { c: col.name, p: fmtEUR(colCost) }) + '</span>';
  box.innerHTML = html;
}

/* ── Mini-panier drawer ── */

function _injectDrawerCSS() {
  if (document.getElementById('cart-drawer-css')) return;
  var s = document.createElement('style');
  s.id = 'cart-drawer-css';
  s.textContent = [
    '.drawer-overlay{position:fixed;inset:0;background:rgba(28,22,18,0.5);z-index:9998;opacity:0;pointer-events:none;transition:opacity .35s;}',
    '.drawer-overlay.open{opacity:1;pointer-events:auto;}',
    '.cart-drawer{position:fixed;top:0;right:0;bottom:0;width:420px;max-width:100vw;background:var(--cream,#FAF6F1);z-index:9999;transform:translateX(100%);transition:transform .4s cubic-bezier(0.16,1,0.3,1);display:flex;flex-direction:column;box-shadow:-20px 0 60px rgba(0,0,0,0.15);}',
    '.cart-drawer.open{transform:translateX(0);}',
    '.drawer-header{display:flex;align-items:center;justify-content:space-between;padding:24px 28px;border-bottom:1px solid rgba(184,151,90,0.15);flex-shrink:0;}',
    '.drawer-title{font-family:var(--font-serif,Georgia,serif);font-size:20px;font-weight:400;color:var(--dark,#1C1612);}',
    '.drawer-count{font-size:12px;color:var(--light,#A8958A);margin-left:8px;}',
    '.drawer-close{background:none;border:none;cursor:pointer;font-size:20px;color:var(--mid,#6B5B4E);padding:4px 0 4px 8px;line-height:1;}',
    '.drawer-close:hover{color:var(--dark,#1C1612);}',
    '.drawer-items{flex:1;overflow-y:auto;padding:16px 28px;}',
    '.drawer-empty{text-align:center;padding:60px 0;color:var(--light,#A8958A);font-size:14px;}',
    '.drawer-item{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid rgba(184,151,90,0.1);}',
    '.drawer-item:last-child{border-bottom:none;}',
    '.drawer-item-img{width:68px;height:68px;object-fit:contain;background:var(--warm,#F2E8DD);flex-shrink:0;}',
    '.drawer-item-info{flex:1;min-width:0;}',
    '.drawer-item-name{font-size:12px;color:var(--dark,#1C1612);font-weight:400;margin-bottom:5px;line-height:1.4;}',
    '.drawer-item-price{font-family:var(--font-serif,Georgia,serif);font-size:16px;color:var(--gold,#B8975A);}',
    '.drawer-item-controls{display:flex;align-items:center;gap:8px;margin-top:8px;}',
    '.drawer-qty-btn{width:26px;height:26px;border:1px solid rgba(184,151,90,0.35);background:none;cursor:pointer;font-size:15px;color:var(--dark,#1C1612);display:flex;align-items:center;justify-content:center;transition:all .2s;line-height:1;}',
    '.drawer-qty-btn:hover{border-color:var(--dark,#1C1612);background:var(--dark,#1C1612);color:#fff;}',
    '.drawer-qty{font-size:13px;color:var(--dark,#1C1612);min-width:18px;text-align:center;}',
    '.drawer-remove{margin-left:auto;background:none;border:none;cursor:pointer;font-size:10px;color:var(--light,#A8958A);letter-spacing:.1em;text-transform:uppercase;padding:0;}',
    '.drawer-remove:hover{color:var(--dark,#1C1612);}',
    '.drawer-footer{padding:18px 28px 24px;border-top:1px solid rgba(184,151,90,0.15);flex-shrink:0;}',
    '.drawer-subtotal{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;}',
    '.drawer-subtotal-label{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--mid,#6B5B4E);}',
    '.drawer-subtotal-amount{font-family:var(--font-serif,Georgia,serif);font-size:16px;color:var(--dark,#1C1612);}',
    '.drawer-shipping-note{font-size:11px;color:var(--light,#A8958A);margin-bottom:16px;text-align:center;}',
    '.drawer-line{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;color:var(--mid,#6B5B4E);margin-bottom:6px;}',
    '.drawer-line-free{color:#4a7c59;font-weight:600;}',
    '.drawer-total{display:flex;justify-content:space-between;align-items:baseline;padding-top:8px;margin:4px 0 8px;border-top:1px solid rgba(184,151,90,0.15);}',
    '.drawer-total-label{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--dark,#1C1612);}',
    '.drawer-total-amount{font-family:var(--font-serif,Georgia,serif);font-size:22px;color:var(--dark,#1C1612);}',
    '.drawer-cta{display:block;width:100%;padding:15px;background:var(--dark,#1C1612);color:var(--cream,#FAF6F1);text-align:center;font-size:11px;letter-spacing:.18em;text-transform:uppercase;text-decoration:none;border:1px solid var(--dark,#1C1612);transition:all .3s;margin-bottom:10px;box-sizing:border-box;}',
    '.drawer-cta:hover{background:transparent;color:var(--dark,#1C1612);}',
    '.drawer-continue{display:block;width:100%;padding:8px;background:none;border:none;cursor:pointer;font-size:11px;color:var(--light,#A8958A);letter-spacing:.12em;text-transform:uppercase;text-align:center;}',
    '.drawer-continue:hover{color:var(--dark,#1C1612);}',
    '@media(max-width:600px){.cart-drawer{width:100vw;}}'
  ].join('');
  document.head.appendChild(s);
}

function _getCartHref() {
  return window.location.pathname.indexOf('/produits/') !== -1 ? '../cart' : '/cart';
}

function _renderDrawerItems() {
  var items = getCartItems();
  var container = document.querySelector('.drawer-items');
  var footer = document.querySelector('.drawer-footer');
  var countEl = document.querySelector('.drawer-count');
  if (!container) return;

  var total = getCartCount();
  if (countEl) countEl.textContent = total > 0 ? '(' + total + ')' : '';

  if (items.length === 0) {
    container.innerHTML = '<p class="drawer-empty">' + _shipT().empty + '</p>';
    if (footer) footer.style.display = 'none';
    return;
  }
  if (footer) footer.style.display = '';

  container.innerHTML = items.map(function(item) {
    var priceStr = item.price.toFixed(2).replace('.', ',') + ' €';
    return '<div class="drawer-item">' +
      '<img class="drawer-item-img" src="' + item.image + '" alt="" loading="lazy">' +
      '<div class="drawer-item-info">' +
        '<div class="drawer-item-name">' + item.name + '</div>' +
        '<div class="drawer-item-price">' + priceStr + '</div>' +
        '<div class="drawer-item-controls">' +
          '<button class="drawer-qty-btn" onclick="drawerQty(\'' + item.id + '\',-1)">−</button>' +
          '<span class="drawer-qty">' + item.qty + '</span>' +
          '<button class="drawer-qty-btn" onclick="drawerQty(\'' + item.id + '\',1)">+</button>' +
          '<button class="drawer-remove" onclick="drawerRemove(\'' + item.id + '\')">' + _shipT().remove + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  var T = _shipT();
  var subtotal = getCartSubtotal();
  var amountEl = document.querySelector('.drawer-subtotal-amount');
  if (amountEl) amountEl.textContent = fmtEUR(subtotal);

  /* Frais estimés : transporteur choisi au panier (Mondial Relay par défaut) */
  var carrier = getSelectedCarrier();
  var cInfo = SHIP.carriers[carrier] || SHIP.carriers['mondial-relay'];
  var ship = getShippingCost(carrier);
  var shipLbl = document.querySelector('.drawer-ship-label');
  var shipAmt = document.querySelector('.drawer-ship-amount');
  if (shipLbl) shipLbl.textContent = _fill(T.ship_lbl, { c: cInfo.name });
  if (shipAmt) {
    shipAmt.textContent = ship === 0 ? T.free : fmtEUR(ship);
    shipAmt.className = 'drawer-ship-amount' + (ship === 0 ? ' drawer-line-free' : '');
  }
  var totalEl = document.querySelector('.drawer-total-amount');
  if (totalEl) totalEl.textContent = fmtEUR(subtotal + ship);

  var noteEl = document.querySelector('.drawer-shipping-note');
  if (noteEl) {
    var mrName = SHIP.carriers['mondial-relay'].name;
    if (subtotal >= SHIP.freeThreshold) {
      noteEl.textContent = '✓ ' + _fill(T.free_now, { c: mrName });
      noteEl.style.color = '#4a7c59';
    } else {
      noteEl.textContent = _fill(T.rem, { a: fmtEUR(SHIP.freeThreshold - subtotal), c: mrName });
      noteEl.style.color = '';
    }
  }
}

function drawerQty(id, delta) {
  var items = getCart();
  var item = items.find(function(i){ return i.id === id; });
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(items);
  _renderDrawerItems();
}

function drawerRemove(id) {
  removeFromCart(id);
  _renderDrawerItems();
}

function _handleDrawerKey(e) {
  if (e.key === 'Escape') closeCartDrawer();
}

function openCartDrawer() {
  _injectDrawerCSS();
  _injectShipCSS();

  var overlay = document.querySelector('.drawer-overlay');
  var drawer = document.querySelector('.cart-drawer');

  if (!drawer) {
    overlay = document.createElement('div');
    overlay.className = 'drawer-overlay';
    overlay.addEventListener('click', closeCartDrawer);
    document.body.appendChild(overlay);

    drawer = document.createElement('div');
    drawer.className = 'cart-drawer';
    drawer.innerHTML =
      '<div class="drawer-header">' +
        '<div><span class="drawer-title">' + _shipT().title + '</span><span class="drawer-count"></span></div>' +
        '<button class="drawer-close" onclick="closeCartDrawer()">✕</button>' +
      '</div>' +
      '<div class="drawer-items"></div>' +
      '<div class="drawer-footer">' +
        '<div class="drawer-subtotal">' +
          '<span class="drawer-subtotal-label">' + _shipT().subtotal + '</span>' +
          '<span class="drawer-subtotal-amount"></span>' +
        '</div>' +
        '<div class="drawer-line"><span class="drawer-ship-label"></span><span class="drawer-ship-amount"></span></div>' +
        '<div class="drawer-total">' +
          '<span class="drawer-total-label">' + _shipT().total + '</span>' +
          '<span class="drawer-total-amount"></span>' +
        '</div>' +
        '<p class="drawer-shipping-note"></p>' +
        '<a href="' + _getCartHref() + '" class="drawer-cta">' + _shipT().order + '</a>' +
        '<button class="drawer-continue" onclick="closeCartDrawer()">' + _shipT().cont + '</button>' +
        paymentBadgesHTML() +
      '</div>';
    document.body.appendChild(drawer);
  }

  _renderDrawerItems();

  requestAnimationFrame(function() {
    overlay.classList.add('open');
    drawer.classList.add('open');
  });

  document.addEventListener('keydown', _handleDrawerKey);
}

function closeCartDrawer() {
  var overlay = document.querySelector('.drawer-overlay');
  var drawer = document.querySelector('.cart-drawer');
  if (overlay) overlay.classList.remove('open');
  if (drawer) drawer.classList.remove('open');
  document.removeEventListener('keydown', _handleDrawerKey);
}

document.addEventListener('DOMContentLoaded', function () {
  updateCartBadge();
  renderProductShipping();
  /* Si la page a un sélecteur de quantité, le total estimé suit */
  var qtyEl = document.getElementById('qty');
  if (qtyEl) ['input', 'change'].forEach(function (ev) { qtyEl.addEventListener(ev, renderProductShipping); });
});

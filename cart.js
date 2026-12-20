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

// ── Packs : économie calculée à partir des prix en vigueur ─────────────
// Contenu réel de chaque pack (produits vendus séparément sur le site).
// Valeur à l'unité = somme des prix actuels (textes « par rapport à l'achat à l'unité »).
// Prix barré et badge −x % = somme des prix barrés des produits inclus (voir plus bas).
// Tout est TOUJOURS recalculé ici. Si elle est inférieure à
// PACK_MIN_SAVING_PCT, aucune économie n'est affichée.
var PACK_CONTENTS = {
  'pack-siwak-complet': [['brosse-siwak', 1], ['tetes-recharges', 1], ['dentifrice-siwak', 1]],
  'pack-1an-full-body': [['gant-corps', 1], ['gant-visage', 1]],
  'pack-tetes-x3':      [['tetes-recharges', 3]],
  'pack-dentifrice-3m': [['dentifrice-siwak', 3]]
};
var PACK_MIN_SAVING_PCT = 5;

function packSaving(id) {
  var parts = PACK_CONTENTS[id], p = PRODUCTS[id];
  if (!parts || !p) return null;
  var value = 0;
  for (var i = 0; i < parts.length; i++) {
    var c = PRODUCTS[parts[i][0]];
    if (!c) return null;
    value += c.price * parts[i][1];
  }
  value = Math.round(value * 100) / 100;
  var saving = Math.round((value - p.price) * 100) / 100;
  var pct = value > 0 ? Math.round((saving / value) * 100) : 0;
  return { value: value, saving: saving, pct: pct, show: saving > 0 && (saving / value) * 100 >= PACK_MIN_SAVING_PCT };
}

// Prix barré d'un pack = somme des prix barrés des produits inclus
// (prix actuel pour un produit sans prix barré). Rien si l'écart est inférieur au seuil.
function packRefPrice(id) {
  var parts = PACK_CONTENTS[id];
  var ref = 0;
  for (var i = 0; i < parts.length; i++) {
    var c = PRODUCTS[parts[i][0]];
    if (!c) return null;
    ref += (typeof c.oldPrice === 'number' ? c.oldPrice : c.price) * parts[i][1];
  }
  return Math.round(ref * 100) / 100;
}
(function () {
  // calculé avant toute modification, à partir des prix barrés des produits seuls
  var refs = {};
  Object.keys(PACK_CONTENTS).forEach(function (id) { refs[id] = packRefPrice(id); });
  Object.keys(refs).forEach(function (id) {
    var p = PRODUCTS[id], ref = refs[id];
    if (!p || ref === null) return;
    if (ref > p.price && (1 - p.price / ref) * 100 >= PACK_MIN_SAVING_PCT) p.oldPrice = ref;
    else delete p.oldPrice;
  });
})();

// ── Livraison et paiement : source unique = api/_shipping.js ──────────
// Les valeurs arrivent par <script src="/api/prices"> (window.ALYA_SHIPPING).
// La copie ci-dessous ne sert QUE si ce chargement échoue : ne pas la modifier
// sans modifier api/_shipping.js à l'identique.
var SHIP = window.ALYA_SHIPPING || {
  // Secours minimal (France seulement) : le serveur revérifie toujours le montant.
  freeThreshold: 45,
  freeCarrier: 'mondial-relay',
  freeCountries: ['FR'],
  dispatch: '24–48 h',
  carriers: {
    'mondial-relay': { name: 'Mondial Relay', mode: 'point relais', delay: '48–72 h', delayIntl: '3–6' },
    'colissimo': { name: 'Colissimo', mode: 'domicile', delay: '24–48 h', delayIntl: '3–5' }
  },
  countries: {
    FR: { name: 'France',
      'mondial-relay': [[150,4.15],[250,4.15],[500,4.49],[1000,5.99],[2000,7.99],[5000,15.99],[10000,15.99],[20000,25.99],[30000,25.99]],
      'colissimo': [[250,6.30],[500,7.59],[750,9.29],[1000,9.59],[2000,11.19],[5000,17.39],[10000,25.29],[15000,31.99],[20000,35.99],[25000,37.99],[30000,39.59]] }
  },
  payment: { cards: ['Visa', 'Mastercard', 'American Express', 'CB'], wallets: true }
};
var FREE_SHIPPING_THRESHOLD = SHIP.freeThreshold;
var MONDIAL_RELAY_TARIFS = SHIP.countries.FR['mondial-relay'];
var COLISSIMO_TARIFS = SHIP.countries.FR['colissimo'];

/* Pays de livraison : celui saisi au checkout, sinon France */
function getShipCountry() {
  try {
    var d = JSON.parse(localStorage.getItem('alyanco_delivery') || '{}');
    if (d.pays && SHIP.countries[d.pays]) return d.pays;
  } catch (e) {}
  return 'FR';
}

function carrierAvailable(carrier, country) {
  var c = SHIP.countries[country || 'FR'];
  return !!(c && c[carrier]);
}

function carrierDelay(carrier, country) {
  var ci = SHIP.carriers[carrier];
  /* France : délai en heures ; autres pays : jours ouvrés (unité traduite) */
  return (country || 'FR') === 'FR' ? ci.delay : ci.delayIntl + ' ' + _shipT().days;
}

function freeShippingCountry(country) {
  return SHIP.freeCountries.indexOf(country || 'FR') !== -1;
}

/* Frais pour un poids et un sous-total donnés (même règle que le serveur).
   null = transporteur non proposé pour ce pays ou poids trop élevé. */
function shippingCostFor(carrier, weight, subtotal, country) {
  if (carrier !== 'colissimo') carrier = 'mondial-relay';
  country = country || getShipCountry();
  var c = SHIP.countries[country];
  if (!c || !c[carrier]) return null;
  if (carrier === SHIP.freeCarrier && subtotal >= SHIP.freeThreshold && freeShippingCountry(country)) return 0;
  var grid = c[carrier];
  for (var j = 0; j < grid.length; j++) {
    if (weight <= grid[j][0]) return grid[j][1];
  }
  return null;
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

function getShippingCost(carrier, country) {
  carrier = carrier || getSelectedCarrier();
  return shippingCostFor(carrier, getCartTotalWeight(), getCartSubtotal(), country);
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
        empty: 'Votre panier est vide', remove: 'Retirer', title: 'Mon Panier', order: 'Commander →', cont: 'Continuer mes achats', col_note: 'La livraison offerte s\'applique uniquement à {m}.', tot_line: 'Total estimé : {v}', dest: 'Livraison vers : {p} (modifiable à l\'étape livraison)', pk_save: 'Économisez {a} (−{p} %) par rapport à l\'achat à l\'unité ({v})', pk_spec: '−{p} % · {a} par rapport à l\'unité', pk_none: 'Pas d\'économie significative par rapport à l\'unité', pk_unit: 'Prix à l\'unité : {v}', pk_unit_q: 'À l\'unité : {q} × {u} = {v}', days: 'jours ouvrés', fs_rem: 'Plus que {a} pour la livraison Mondial Relay offerte', fs_ok: 'Livraison Mondial Relay offerte', fs_one: 'Ajoutez {n} ({p}) et la livraison Mondial Relay est offerte', fs_two: 'Ajoutez {n1} + {n2} ({p} les 2) et la livraison Mondial Relay est offerte', fs_col: 'La livraison vous sera offerte si vous choisissez Mondial Relay', fs_add: 'Ajouter', fs_add2: 'Ajouter les 2', fs_added: 'Ajouté ✓', pp_open: 'Choisir mes produits', pp_title: 'Choisir mes produits', pp_in: 'Dans votre panier', pp_add: 'Ajouter au panier', pp_close: 'Fermer', pp_minus: 'Retirer un', pp_plus: 'Ajouter un' },
  en: { plus: '+ {p} {c} shipping', from: 'free from {t}', free_now: 'Free {c} shipping', alt: 'or {c} home delivery: {p}',
        total: 'Estimated total', ship_lbl: 'Estimated shipping ({c})', free: 'Free', subtotal: 'Subtotal',
        rem: '{a} away from free {c} shipping', pay: 'Secure payment', delay: 'delivered in {d} to a pickup point',
        empty: 'Your cart is empty', remove: 'Remove', title: 'My Cart', order: 'Checkout →', cont: 'Continue shopping', col_note: 'Free shipping applies to {m} only.', tot_line: 'Estimated total: {v}', dest: 'Shipping to: {p} (can be changed at the shipping step)', pk_save: 'Save {a} (−{p}%) vs buying separately ({v})', pk_spec: '−{p}% · {a} vs buying separately', pk_none: 'No significant saving vs buying separately', pk_unit: 'Price on its own: {v}', pk_unit_q: 'Bought separately: {q} × {u} = {v}', days: 'business days', fs_rem: '{a} away from free Mondial Relay delivery', fs_ok: 'Free Mondial Relay delivery', fs_one: 'Add {n} ({p}) and Mondial Relay delivery is free', fs_two: 'Add {n1} + {n2} ({p} for both) and Mondial Relay delivery is free', fs_col: 'Delivery will be free if you choose Mondial Relay', fs_add: 'Add', fs_add2: 'Add both', fs_added: 'Added ✓', pp_open: 'Choose my products', pp_title: 'Choose my products', pp_in: 'In your cart', pp_add: 'Add to cart', pp_close: 'Close', pp_minus: 'Remove one', pp_plus: 'Add one' },
  nl: { plus: '+ {p} verzendkosten {c}', from: 'gratis vanaf {t}', free_now: 'Gratis verzending {c}', alt: 'of {c} thuisbezorging: {p}',
        total: 'Geschat totaal', ship_lbl: 'Geschatte verzending ({c})', free: 'Gratis', subtotal: 'Subtotaal',
        rem: 'Nog {a} voor gratis verzending {c}', pay: 'Veilig betalen', delay: 'geleverd in {d} bij een afhaalpunt',
        empty: 'Je winkelwagen is leeg', remove: 'Verwijderen', title: 'Mijn winkelwagen', order: 'Bestellen →', cont: 'Verder winkelen', col_note: 'Gratis verzending geldt alleen voor {m}.', tot_line: 'Geschat totaal: {v}', dest: 'Verzending naar: {p} (aan te passen bij de verzendstap)', pk_save: 'Bespaar {a} (−{p}%) t.o.v. los kopen ({v})', pk_spec: '−{p}% · {a} t.o.v. los kopen', pk_none: 'Geen noemenswaardige besparing t.o.v. los kopen', pk_unit: 'Losse prijs: {v}', pk_unit_q: 'Los gekocht: {q} × {u} = {v}', days: 'werkdagen', fs_rem: 'Nog {a} voor gratis Mondial Relay verzending', fs_ok: 'Gratis Mondial Relay verzending', fs_one: 'Voeg {n} ({p}) toe en de Mondial Relay verzending is gratis', fs_two: 'Voeg {n1} + {n2} ({p} samen) toe en de Mondial Relay verzending is gratis', fs_col: 'De verzending is gratis als je Mondial Relay kiest', fs_add: 'Toevoegen', fs_add2: 'Beide toevoegen', fs_added: 'Toegevoegd ✓', pp_open: 'Mijn producten kiezen', pp_title: 'Mijn producten kiezen', pp_in: 'In je winkelwagen', pp_add: 'In winkelwagen', pp_close: 'Sluiten', pp_minus: 'Eén minder', pp_plus: 'Eén meer' },
  de: { plus: '+ {p} Versand {c}', from: 'kostenlos ab {t}', free_now: 'Kostenloser Versand mit {c}', alt: 'oder {c} Hauszustellung: {p}',
        total: 'Geschätzte Summe', ship_lbl: 'Geschätzter Versand ({c})', free: 'Kostenlos', subtotal: 'Zwischensumme',
        rem: 'Noch {a} bis zum kostenlosen Versand mit {c}', pay: 'Sichere Zahlung', delay: 'Lieferung in {d} an einen Abholpunkt',
        empty: 'Ihr Warenkorb ist leer', remove: 'Entfernen', title: 'Mein Warenkorb', order: 'Zur Kasse →', cont: 'Weiter einkaufen', col_note: 'Kostenloser Versand gilt nur für {m}.', tot_line: 'Geschätzte Summe: {v}', dest: 'Versand nach: {p} (im Versandschritt änderbar)', pk_save: 'Sie sparen {a} (−{p} %) gegenüber dem Einzelkauf ({v})', pk_spec: '−{p} % · {a} gegenüber Einzelkauf', pk_none: 'Keine nennenswerte Ersparnis gegenüber dem Einzelkauf', pk_unit: 'Einzelpreis: {v}', pk_unit_q: 'Einzeln gekauft: {q} × {u} = {v}', days: 'Werktage', fs_rem: 'Noch {a} bis zum kostenlosen Mondial Relay Versand', fs_ok: 'Kostenloser Mondial Relay Versand', fs_one: 'Fügen Sie {n} ({p}) hinzu und der Mondial Relay Versand ist kostenlos', fs_two: 'Fügen Sie {n1} + {n2} ({p} zusammen) hinzu und der Mondial Relay Versand ist kostenlos', fs_col: 'Der Versand ist kostenlos, wenn Sie Mondial Relay wählen', fs_add: 'Hinzufügen', fs_add2: 'Beide hinzufügen', fs_added: 'Hinzugefügt ✓', pp_open: 'Meine Produkte wählen', pp_title: 'Meine Produkte wählen', pp_in: 'In Ihrem Warenkorb', pp_add: 'In den Warenkorb', pp_close: 'Schließen', pp_minus: 'Eins weniger', pp_plus: 'Eins mehr' },
  it: { plus: '+ {p} di spedizione {c}', from: 'gratuita da {t}', free_now: 'Spedizione {c} gratuita', alt: 'oppure {c} a domicilio: {p}',
        total: 'Totale stimato', ship_lbl: 'Spedizione stimata ({c})', free: 'Gratuita', subtotal: 'Subtotale',
        rem: 'Ancora {a} per la spedizione {c} gratuita', pay: 'Pagamento sicuro', delay: 'consegna in {d} in punto di ritiro',
        empty: 'Il tuo carrello è vuoto', remove: 'Rimuovi', title: 'Il mio carrello', order: 'Ordina →', cont: 'Continua gli acquisti', col_note: 'La spedizione gratuita vale solo per {m}.', tot_line: 'Totale stimato: {v}', dest: 'Spedizione verso: {p} (modificabile al passo spedizione)', pk_save: 'Risparmi {a} (−{p}%) rispetto all\'acquisto singolo ({v})', pk_spec: '−{p}% · {a} rispetto all\'acquisto singolo', pk_none: 'Nessun risparmio significativo rispetto all\'acquisto singolo', pk_unit: 'Prezzo singolo: {v}', pk_unit_q: 'Acquistati singolarmente: {q} × {u} = {v}', days: 'giorni lavorativi', fs_rem: 'Ancora {a} per la spedizione Mondial Relay gratuita', fs_ok: 'Spedizione Mondial Relay gratuita', fs_one: 'Aggiungi {n} ({p}) e la spedizione Mondial Relay è gratuita', fs_two: 'Aggiungi {n1} + {n2} ({p} insieme) e la spedizione Mondial Relay è gratuita', fs_col: 'La spedizione sarà gratuita se scegli Mondial Relay', fs_add: 'Aggiungi', fs_add2: 'Aggiungi entrambi', fs_added: 'Aggiunto ✓', pp_open: 'Scegli i miei prodotti', pp_title: 'Scegli i miei prodotti', pp_in: 'Nel tuo carrello', pp_add: 'Aggiungi al carrello', pp_close: 'Chiudi', pp_minus: 'Togli uno', pp_plus: 'Aggiungi uno' },
  pt: { plus: '+ {p} de envio {c}', from: 'grátis a partir de {t}', free_now: 'Envio {c} grátis', alt: 'ou {c} ao domicílio: {p}',
        total: 'Total estimado', ship_lbl: 'Envio estimado ({c})', free: 'Grátis', subtotal: 'Subtotal',
        rem: 'Faltam {a} para o envio {c} grátis', pay: 'Pagamento seguro', delay: 'entregue em {d} num ponto de recolha',
        empty: 'O seu carrinho está vazio', remove: 'Remover', title: 'O meu carrinho', order: 'Encomendar →', cont: 'Continuar a comprar', col_note: 'O envio grátis aplica-se apenas a {m}.', tot_line: 'Total estimado: {v}', dest: 'Envio para: {p} (pode alterar no passo de envio)', pk_save: 'Poupa {a} (−{p}%) face à compra individual ({v})', pk_spec: '−{p}% · {a} face à compra individual', pk_none: 'Sem poupança significativa face à compra individual', pk_unit: 'Preço individual: {v}', pk_unit_q: 'Comprados individualmente: {q} × {u} = {v}', days: 'dias úteis', fs_rem: 'Faltam {a} para o envio Mondial Relay grátis', fs_ok: 'Envio Mondial Relay grátis', fs_one: 'Adicione {n} ({p}) e o envio Mondial Relay é grátis', fs_two: 'Adicione {n1} + {n2} ({p} os 2) e o envio Mondial Relay é grátis', fs_col: 'O envio será grátis se escolher Mondial Relay', fs_add: 'Adicionar', fs_add2: 'Adicionar os 2', fs_added: 'Adicionado ✓', pp_open: 'Escolher os meus produtos', pp_title: 'Escolher os meus produtos', pp_in: 'No seu carrinho', pp_add: 'Adicionar ao carrinho', pp_close: 'Fechar', pp_minus: 'Tirar um', pp_plus: 'Adicionar um' },
  es: { plus: '+ {p} de envío {c}', from: 'gratis desde {t}', free_now: 'Envío {c} gratis', alt: 'o {c} a domicilio: {p}',
        total: 'Total estimado', ship_lbl: 'Envío estimado ({c})', free: 'Gratis', subtotal: 'Subtotal',
        rem: 'Faltan {a} para el envío {c} gratis', pay: 'Pago seguro', delay: 'entregado en {d} en punto de recogida',
        empty: 'Tu carrito está vacío', remove: 'Quitar', title: 'Mi carrito', order: 'Pedir →', cont: 'Seguir comprando', col_note: 'El envío gratis solo se aplica a {m}.', tot_line: 'Total estimado: {v}', dest: 'Envío a: {p} (puedes cambiarlo en el paso de envío)', pk_save: 'Ahorras {a} (−{p}%) frente a la compra por separado ({v})', pk_spec: '−{p}% · {a} frente a la compra por separado', pk_none: 'Sin ahorro significativo frente a la compra por separado', pk_unit: 'Precio por separado: {v}', pk_unit_q: 'Por separado: {q} × {u} = {v}', days: 'días hábiles', fs_rem: 'Faltan {a} para el envío Mondial Relay gratis', fs_ok: 'Envío Mondial Relay gratis', fs_one: 'Añade {n} ({p}) y el envío Mondial Relay es gratis', fs_two: 'Añade {n1} + {n2} ({p} los 2) y el envío Mondial Relay es gratis', fs_col: 'El envío será gratis si eliges Mondial Relay', fs_add: 'Añadir', fs_add2: 'Añadir los 2', fs_added: 'Añadido ✓', pp_open: 'Elegir mis productos', pp_title: 'Elegir mis productos', pp_in: 'En tu carrito', pp_add: 'Añadir al carrito', pp_close: 'Cerrar', pp_minus: 'Quitar uno', pp_plus: 'Añadir uno' }
};

function _shipT() {
  var lang = localStorage.getItem('alya_lang') || 'fr';
  return SHIP_T[lang] || SHIP_T.fr;
}

function _fill(str, vals) {
  return str.replace(/\{(\w+)\}/g, function (m, k) { return vals[k] !== undefined ? vals[k] : m; });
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
  var country = getShipCountry();
  var mrCost = shippingCostFor('mondial-relay', w, sub, country);
  var colCost = shippingCostFor('colissimo', w, sub, country);
  var T = _shipT();
  var html = '';
  if (mrCost === 0) {
    html = '<span class="ship-free">✓ ' + _fill(T.free_now, { c: mr.name }) + '</span> · ' + _fill(T.delay, { d: carrierDelay('mondial-relay', country) });
  } else if (mrCost !== null) {
    html = '<strong>' + _fill(T.plus, { p: fmtEUR(mrCost), c: mr.name }) + '</strong>' +
      (freeShippingCountry(country) ? ' · ' + _fill(T.from, { t: fmtEUR(SHIP.freeThreshold).replace(',00', '') }) : '') +
      '<br>' + _fill(T.tot_line, { v: '<strong>' + fmtEUR(sub + mrCost) + '</strong>' }) + ' (' + _fill(T.delay, { d: carrierDelay('mondial-relay', country) }) + ')';
  } else if (colCost !== null) {
    html = '<strong>' + _fill(T.plus, { p: fmtEUR(colCost), c: col.name }) + '</strong>' +
      '<br>' + _fill(T.tot_line, { v: '<strong>' + fmtEUR(sub + colCost) + '</strong>' });
  }
  if (mrCost !== null && colCost !== null) html += '<span class="ship-alt">' + _fill(T.alt, { c: col.name, p: fmtEUR(colCost) }) + '</span>';
  if (country !== 'FR') html += '<span class="ship-alt">' + _fill(T.dest, { p: SHIP.countries[country].name }) + '</span>';
  box.innerHTML = html;
}

/* ── Bloc « livraison offerte » : progression + suggestion ─────────────
   Montants calculés depuis les prix en vigueur. Suggestion : le produit
   complémentaire le moins cher qui fait atteindre le seuil ; sinon le duo
   le moins cher. Jamais de suggestion d'un seul produit s'il ne suffit pas. */
var _stockStatus = null; // { id: 'ok' | 'rupture' ... } chargé une fois
function _loadStockOnce() {
  if (_stockStatus !== null || typeof fetch !== 'function') return;
  _stockStatus = {};
  fetch('/api/stock').then(function (r) { return r.ok ? r.json() : {}; }).then(function (d) {
    Object.keys(d || {}).forEach(function (id) { if (d[id] && d[id].status) _stockStatus[id] = d[id].status; });
    if (document.querySelector('.cart-drawer.open')) _renderDrawerItems();
    if (typeof renderCart === 'function' && document.getElementById('cartSection')) renderCart();
  }).catch(function () {});
}

function _productName(id) {
  var lang = localStorage.getItem('alya_lang') || 'fr';
  return (PRODUCT_NAMES[lang] || PRODUCT_NAMES.fr)[id] || PRODUCTS[id].name;
}

var SUGGEST_REQUIRES = {
  'tetes-recharges': ['brosse-siwak', 'pack-siwak-complet'],
  'pack-tetes-x3':   ['brosse-siwak', 'pack-siwak-complet']
};

function freeShipSuggestion(subtotal) {
  var remaining = Math.round((SHIP.freeThreshold - subtotal) * 100) / 100;
  if (remaining <= 0) return null;
  var inCart = {};
  getCart().forEach(function (i) { inCart[i.id] = true; });
  var cands = Object.keys(PRODUCTS).filter(function (id) {
    if (id === 'sac-cadeau' || inCart[id]) return false;
    if (_stockStatus && _stockStatus[id] === 'rupture') return false;
    // recharges proposées seulement si le panier contient déjà une brosse
    var needs = SUGGEST_REQUIRES[id];
    if (needs && !needs.some(function (n) { return inCart[n]; })) return false;
    // pas un pack qui contient déjà un produit du panier
    var parts = (typeof PACK_CONTENTS !== 'undefined' && PACK_CONTENTS[id]) || [];
    for (var i = 0; i < parts.length; i++) if (inCart[parts[i][0]]) return false;
    return true;
  });
  var best = null;
  cands.forEach(function (id) {
    var p = PRODUCTS[id].price;
    if (p >= remaining && (!best || p < best.total)) best = { ids: [id], total: p };
  });
  if (best) return best;
  function overlaps(a, b) {
    var pa = (PACK_CONTENTS[a] || []).map(function (x) { return x[0]; });
    var pb = (PACK_CONTENTS[b] || []).map(function (x) { return x[0]; });
    return pa.indexOf(b) !== -1 || pb.indexOf(a) !== -1;
  }
  for (var i = 0; i < cands.length; i++) for (var j = i + 1; j < cands.length; j++) {
    var a = cands[i], b = cands[j];
    if (overlaps(a, b)) continue;
    var t = Math.round((PRODUCTS[a].price + PRODUCTS[b].price) * 100) / 100;
    if (t >= remaining && (!best || t < best.total)) best = { ids: [a, b], total: t };
  }
  return best;
}

/* Ajoute des produits sans ouvrir ni fermer le tiroir, puis rafraîchit l'affichage */
function addSuggested(ids, btn) {
  var cart = getCart();
  ids.forEach(function (id) {
    var ex = cart.find(function (i) { return i.id === id; });
    if (ex) ex.qty += 1; else cart.push({ id: id, qty: 1 });
  });
  saveCart(cart);
  if (btn) { btn.disabled = true; btn.textContent = _shipT().fs_added; }
  if (document.querySelector('.cart-drawer.open')) _renderDrawerItems();
  if (typeof renderCart === 'function' && document.getElementById('cartSection')) renderCart();
}

function freeShipBlockHTML(subtotal, country, carrier) {
  if (!freeShippingCountry(country)) return '';
  _loadStockOnce();
  var T = _shipT(), thr = SHIP.freeThreshold;
  var pct = Math.max(0, Math.min(100, Math.round(subtotal / thr * 100)));
  if (subtotal >= thr) {
    if (carrier === 'colissimo') {
      // Seuil atteint mais Colissimo choisi : la gratuité ne vaut qu'en Mondial Relay
      return '<div class="fsb fsb-col"><div class="fsb-msg">' + T.fs_col + '</div>' +
        '<div class="fsb-track"><div class="fsb-fill" style="width:100%"></div></div></div>';
    }
    return '<div class="fsb fsb-ok"><div class="fsb-msg">✓ ' + T.fs_ok + '</div>' +
      '<div class="fsb-track"><div class="fsb-fill" style="width:100%"></div></div></div>';
  }
  var html = '<div class="fsb"><div class="fsb-msg">' + _fill(T.fs_rem, { a: '<strong>' + fmtEUR(thr - subtotal) + '</strong>' }) + '</div>' +
    '<div class="fsb-track"><div class="fsb-fill" style="width:' + pct + '%"></div></div>';
  var sg = freeShipSuggestion(subtotal);
  if (sg) {
    var imgs = sg.ids.map(function (id) { return '<img src="' + PRODUCTS[id].image + '" alt="" loading="lazy">'; }).join('');
    var txt = sg.ids.length === 1
      ? _fill(T.fs_one, { n: _productName(sg.ids[0]), p: fmtEUR(sg.total) })
      : _fill(T.fs_two, { n1: _productName(sg.ids[0]), n2: _productName(sg.ids[1]), p: fmtEUR(sg.total) });
    html += '<div class="fsb-sug"><div class="fsb-imgs">' + imgs + '</div><div class="fsb-sug-txt">' + txt + '</div>' +
      '<button type="button" class="fsb-btn" onclick="addSuggested([' + sg.ids.map(function (i) { return '\'' + i + '\''; }).join(',') + '], this)">' +
      (sg.ids.length === 1 ? T.fs_add : T.fs_add2) + '</button></div>';
  }
  html += '<button type="button" class="fsb-pick" onclick="openProductPicker()">' + T.pp_open + ' →</button>';
  return html + '</div>';
}

function _injectFsbCSS() {
  if (document.getElementById('fsb-css')) return;
  var s = document.createElement('style');
  s.id = 'fsb-css';
  s.textContent = [
    '.fsb{background:rgba(184,151,90,0.08);border:1px solid rgba(184,151,90,0.3);padding:12px 14px;margin:8px 0 14px;text-align:left;font-family:var(--font-sans,system-ui,sans-serif);}',
    '.fsb-msg{font-size:13px;color:var(--dark,#1C1612);margin-bottom:8px;line-height:1.4;}',
    '.fsb-ok .fsb-msg{color:#4a7c59;font-weight:600;}',
    '.fsb-track{height:6px;background:rgba(184,151,90,0.2);border-radius:3px;overflow:hidden;}',
    '.fsb-fill{height:100%;background:linear-gradient(90deg,var(--gold-light,#D4B896),var(--gold,#B8975A));border-radius:3px;transition:width .5s ease;}',
    '.fsb-ok .fsb-fill{background:#4a7c59;}',
    '.fsb-sug{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:12px;padding-top:12px;border-top:1px dashed rgba(184,151,90,0.3);}',
    '.fsb-imgs{display:flex;flex-shrink:0;}',
    '.fsb-imgs img{width:40px;height:40px;object-fit:contain;background:var(--warm,#F2E8DD);border:1px solid rgba(184,151,90,0.2);}',
    '.fsb-imgs img+img{margin-left:-10px;}',
    '.fsb-sug-txt{flex:1;font-size:12px;color:var(--mid,#6B5B4E);line-height:1.4;}',
    '.fsb-btn{flex:1 1 100%;padding:11px 12px;background:var(--dark,#1C1612);color:#fff;border:none;font-size:11px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;font-family:inherit;}',
    '.fsb-btn:disabled{background:#4a7c59;cursor:default;}',
    '.fsb-pick{display:block;width:100%;margin-top:8px;padding:10px 12px;background:transparent;color:var(--dark,#1C1612);border:1px solid var(--dark,#1C1612);font-size:11px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;font-family:inherit;}'
  ].join('');
  document.head.appendChild(s);
}

/* ── Fenêtre « Choisir mes produits » ──────────────────────────────────
   Liste tous les produits en stock (hors sac cadeau), quantités modifiables,
   progression vers la livraison Mondial Relay offerte mise à jour en direct.
   « Ajouter au panier » applique toute la sélection d'un coup. */
var _pickSel = null;

function _pickerIds() {
  return Object.keys(PRODUCTS).filter(function (id) {
    if (id === 'sac-cadeau') return false;
    return !(_stockStatus && _stockStatus[id] === 'rupture');
  });
}

function _pickSubtotal() {
  var sub = 0;
  getCart().forEach(function (i) {        // articles hors liste (ex. sac cadeau) gardés tels quels
    if (!(i.id in _pickSel) && PRODUCTS[i.id]) sub += PRODUCTS[i.id].price * i.qty;
  });
  Object.keys(_pickSel).forEach(function (id) { sub += PRODUCTS[id].price * _pickSel[id]; });
  return Math.round(sub * 100) / 100;
}

function _renderPickerProgress() {
  var el = document.getElementById('ppProgress');
  if (!el) return;
  var T = _shipT(), thr = SHIP.freeThreshold, sub = _pickSubtotal();
  var pct = Math.max(0, Math.min(100, Math.round(sub / thr * 100)));
  var ok = sub >= thr;
  el.className = 'fsb' + (ok ? ' fsb-ok' : '');
  el.innerHTML = '<div class="fsb-msg">' + (ok ? '✓ ' + T.fs_ok : _fill(T.fs_rem, { a: '<strong>' + fmtEUR(thr - sub) + '</strong>' })) + '</div>' +
    '<div class="fsb-track"><div class="fsb-fill" style="width:' + (ok ? 100 : pct) + '%"></div></div>';
  // le bouton n'est actif que si la sélection change quelque chose
  var btn = document.getElementById('ppAdd');
  if (btn) {
    var changed = getCart().some(function (i) { return (i.id in _pickSel) && _pickSel[i.id] !== i.qty; }) ||
      Object.keys(_pickSel).some(function (id) { return _pickSel[id] > 0 && !getCart().some(function (i) { return i.id === id; }); });
    btn.disabled = !changed;
  }
}

function pickerQty(id, delta) {
  _pickSel[id] = Math.max(0, Math.min(99, (_pickSel[id] || 0) + delta));
  var q = document.querySelector('.pp-row[data-id="' + id + '"] .pp-qty');
  if (q) q.textContent = _pickSel[id];
  var row = document.querySelector('.pp-row[data-id="' + id + '"]');
  if (row) row.classList.toggle('pp-sel', _pickSel[id] > 0);
  _renderPickerProgress();
}

function openProductPicker() {
  _injectFsbCSS();
  _injectPickerCSS();
  _loadStockOnce();
  closeProductPicker(true);
  var T = _shipT();
  var inCart = {};
  getCart().forEach(function (i) { inCart[i.id] = i.qty; });
  _pickSel = {};
  var rows = _pickerIds().map(function (id) {
    var p = PRODUCTS[id], q = inCart[id] || 0;
    _pickSel[id] = q;
    var old = (typeof p.oldPrice === 'number' && p.oldPrice > p.price) ? ' <s>' + fmtEUR(p.oldPrice) + '</s>' : '';
    return '<div class="pp-row' + (q > 0 ? ' pp-sel' : '') + '" data-id="' + id + '">' +
      '<img src="' + p.image + '" alt="" loading="lazy">' +
      '<div class="pp-info"><div class="pp-name">' + _productName(id) + '</div>' +
      '<div class="pp-price">' + fmtEUR(p.price) + old + '</div>' +
      (q > 0 ? '<div class="pp-in">' + T.pp_in + '</div>' : '') + '</div>' +
      '<div class="pp-ctrl"><button type="button" aria-label="' + T.pp_minus + '" onclick="pickerQty(\'' + id + '\',-1)">−</button>' +
      '<span class="pp-qty">' + q + '</span>' +
      '<button type="button" aria-label="' + T.pp_plus + '" onclick="pickerQty(\'' + id + '\',1)">+</button></div></div>';
  }).join('');
  var ov = document.createElement('div');
  ov.id = 'ppOverlay';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.innerHTML = '<div class="pp-card">' +
    '<div class="pp-head"><span class="pp-title">' + T.pp_title + '</span>' +
    '<button type="button" class="pp-x" aria-label="' + T.pp_close + '" onclick="closeProductPicker()">✕</button></div>' +
    '<div class="pp-prog"><div id="ppProgress"></div></div>' +
    '<div class="pp-list">' + rows + '</div>' +
    '<div class="pp-foot"><button type="button" id="ppAdd" class="pp-add" onclick="applyProductPicker()">' + T.pp_add + '</button>' +
    '<button type="button" class="pp-close" onclick="closeProductPicker()">' + T.pp_close + '</button></div></div>';
  ov.addEventListener('click', function (e) { if (e.target === ov) closeProductPicker(); });
  document.body.appendChild(ov);
  document.documentElement.classList.add('pp-lock');
  document.addEventListener('keydown', _ppKey);
  _renderPickerProgress();
  var add = document.getElementById('ppAdd'); if (add) add.focus();
}

function _ppKey(e) {
  if (e.key === 'Escape' && document.getElementById('ppOverlay')) closeProductPicker();
}

function closeProductPicker(silent) {
  var ov = document.getElementById('ppOverlay');
  if (ov) ov.remove();
  document.documentElement.classList.remove('pp-lock');
  document.removeEventListener('keydown', _ppKey);
  if (!silent) _pickSel = null;
}

function applyProductPicker() {
  if (!_pickSel) return;
  var sel = _pickSel;
  // Articles déjà présents : même place, nouvelle quantité (retirés si 0).
  // Articles hors liste (ex. sac cadeau) : inchangés. Nouveaux : ajoutés à la fin.
  var seen = {};
  var cart = getCart().filter(function (i) {
    seen[i.id] = true;
    if (!(i.id in sel)) return true;
    i.qty = sel[i.id];
    return i.qty > 0;
  });
  Object.keys(sel).forEach(function (id) {
    if (!seen[id] && sel[id] > 0) cart.push({ id: id, qty: sel[id] });
  });
  saveCart(cart);
  closeProductPicker();
  if (document.querySelector('.cart-drawer.open')) _renderDrawerItems();
  if (typeof renderCart === 'function' && document.getElementById('cartSection')) renderCart();
}

function _injectPickerCSS() {
  if (document.getElementById('pp-css')) return;
  var s = document.createElement('style');
  s.id = 'pp-css';
  s.textContent = [
    'html.pp-lock,html.pp-lock body{overflow:hidden;}',
    '#ppOverlay{position:fixed;inset:0;z-index:100000;background:rgba(28,22,18,0.55);display:flex;align-items:flex-end;justify-content:center;}',
    '@media(min-width:601px){#ppOverlay{align-items:center;padding:20px;}}',
    '.pp-card{background:var(--cream,#FAF6F1);width:100%;max-width:480px;max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;font-family:var(--font-sans,system-ui,sans-serif);box-shadow:0 -10px 40px rgba(0,0,0,.2);}',
    '.pp-head{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid rgba(184,151,90,0.2);}',
    '.pp-title{font-family:var(--font-serif,Georgia,serif);font-size:20px;color:var(--dark,#1C1612);}',
    '.pp-x{background:none;border:none;font-size:20px;cursor:pointer;color:var(--mid,#6B5B4E);padding:4px 8px;}',
    '.pp-prog{padding:12px 20px 0;}',
    '.pp-prog .fsb{margin:0 0 8px;}',
    '.pp-list{overflow-y:auto;padding:4px 20px;flex:1;-webkit-overflow-scrolling:touch;}',
    '.pp-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid rgba(184,151,90,0.12);}',
    '.pp-row img{width:52px;height:52px;object-fit:contain;background:var(--warm,#F2E8DD);flex-shrink:0;}',
    '.pp-info{flex:1;min-width:0;}',
    '.pp-name{font-size:13px;color:var(--dark,#1C1612);line-height:1.3;}',
    '.pp-price{font-size:13px;color:var(--gold,#B8975A);margin-top:2px;}',
    '.pp-price s{color:var(--light,#A8958A);margin-left:6px;font-size:12px;}',
    '.pp-in{display:inline-block;margin-top:4px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#4a7c59;background:rgba(74,124,89,.1);padding:2px 6px;}',
    '.pp-sel .pp-name{font-weight:600;}',
    '.pp-ctrl{display:flex;align-items:center;flex-shrink:0;border:1px solid rgba(184,151,90,0.4);}',
    '.pp-ctrl button{width:34px;height:34px;border:none;background:none;font-size:17px;cursor:pointer;color:var(--dark,#1C1612);}',
    '.pp-qty{min-width:22px;text-align:center;font-size:14px;}',
    '.pp-foot{padding:12px 20px calc(12px + env(safe-area-inset-bottom));border-top:1px solid rgba(184,151,90,0.2);display:flex;flex-direction:column;gap:6px;}',
    '.pp-add{padding:14px;background:var(--dark,#1C1612);color:#fff;border:none;font-size:12px;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;font-family:inherit;}',
    '.pp-add:disabled{opacity:.4;cursor:default;}',
    '.pp-close{padding:8px;background:none;border:none;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--mid,#6B5B4E);cursor:pointer;font-family:inherit;}'
  ].join('');
  document.head.appendChild(s);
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
  var shipCountry = getShipCountry();
  var carrier = getSelectedCarrier();
  if (!carrierAvailable(carrier, shipCountry)) carrier = carrierAvailable('mondial-relay', shipCountry) ? 'mondial-relay' : 'colissimo';
  var cInfo = SHIP.carriers[carrier] || SHIP.carriers['mondial-relay'];
  var ship = getShippingCost(carrier);
  var shipKnown = ship !== null;
  if (!shipKnown) ship = 0;
  var shipLbl = document.querySelector('.drawer-ship-label');
  var shipAmt = document.querySelector('.drawer-ship-amount');
  if (shipLbl) shipLbl.textContent = _fill(T.ship_lbl, { c: cInfo.name });
  if (shipAmt) {
    shipAmt.textContent = !shipKnown ? '—' : ship === 0 ? T.free : fmtEUR(ship);
    shipAmt.className = 'drawer-ship-amount' + (shipKnown && ship === 0 ? ' drawer-line-free' : '');
  }
  var totalEl = document.querySelector('.drawer-total-amount');
  if (totalEl) totalEl.textContent = fmtEUR(subtotal + ship);

  var noteEl = document.querySelector('.drawer-shipping-note');
  if (noteEl) {
    if (!freeShippingCountry(shipCountry)) {
      noteEl.textContent = _fill(T.dest, { p: SHIP.countries[shipCountry].name });
    } else {
      _injectFsbCSS();
      noteEl.innerHTML = freeShipBlockHTML(subtotal, shipCountry, carrier);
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
  if (e.key !== 'Escape') return;
  if (document.getElementById('ppOverlay')) { closeProductPicker(); return; } // d'abord la fenêtre produits
  closeCartDrawer();
}

function openCartDrawer() {
  if (typeof window.nlHide === 'function') window.nlHide(); // jamais la newsletter par-dessus le tiroir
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
        '<div class="drawer-shipping-note"></div>' +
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


/* Textes d'économie des packs, recalculés après les traductions (événement load) */
function applyPackSavings() {
  var T = _shipT();
  document.querySelectorAll('[data-pack-save]').forEach(function (el) {
    var sv = packSaving(el.getAttribute('data-pack-save'));
    if (!sv) return;
    var isSpan = el.tagName === 'SPAN';
    if (!sv.show) {
      if (isSpan) el.textContent = T.pk_none;
      else el.style.display = 'none';
      return;
    }
    el.style.display = '';
    el.textContent = _fill(isSpan ? T.pk_spec : T.pk_save, { a: fmtEUR(sv.saving), p: sv.pct, v: fmtEUR(sv.value) });
  });
  document.querySelectorAll('[data-unit]').forEach(function (el) {
    var parts = el.getAttribute('data-unit').split(':'), c = PRODUCTS[parts[0]], q = parseInt(parts[1], 10) || 1;
    if (!c) return;
    var base = el.getAttribute('data-unit-base');
    if (base === null) {
      /* texte d'origine (déjà traduit), sans ancienne « valeur » */
      base = el.textContent.replace(/\s*[·-]?\s*(Valeur|Value|Wert|Waarde|Valore|Valor)\s*:.*$/i, '').trim();
      el.setAttribute('data-unit-base', base);
    }
    var unit = q > 1 ? _fill(T.pk_unit_q, { q: q, u: fmtEUR(c.price), v: fmtEUR(c.price * q) }) : _fill(T.pk_unit, { v: fmtEUR(c.price) });
    el.textContent = (base ? base + ' · ' : '') + unit;
  });
}
window.addEventListener('load', applyPackSavings);

/* Bandeau promo : « jusqu'à −x % » = plus forte remise réellement affichée
   sur le site (prix actuel vs prix barré). Masqué s'il n'y a aucune remise. */
function renderMaxPromo() {
  var max = 0;
  Object.keys(PRODUCTS).forEach(function (id) {
    var p = PRODUCTS[id];
    if (typeof p.oldPrice === 'number' && p.oldPrice > p.price) {
      max = Math.max(max, Math.round((1 - p.price / p.oldPrice) * 100));
    }
  });
  document.querySelectorAll('[data-max-promo]').forEach(function (el) {
    if (max > 0) el.innerHTML = ' jusqu\'à −' + max + '&nbsp;%';
    else el.style.display = 'none';
  });
}

document.addEventListener('DOMContentLoaded', function () {
  updateCartBadge();
  renderMaxPromo();
  renderProductShipping();
  /* Si la page a un sélecteur de quantité, le total estimé suit */
  var qtyEl = document.getElementById('qty');
  if (qtyEl) ['input', 'change'].forEach(function (ev) { qtyEl.addEventListener(ev, renderProductShipping); });
});

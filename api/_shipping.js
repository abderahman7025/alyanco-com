// api/_shipping.js — SOURCE UNIQUE des frais, délais et moyens de paiement ALYA & CO.
//
// Tout le site lit ces valeurs :
//   - le serveur (calcul du montant à payer, api/_security.js) les importe directement ;
//   - les pages les reçoivent via /api/prices (window.ALYA_SHIPPING), lu par cart.js
//     pour la fiche produit, le tiroir panier, le panier, le checkout et le paiement.
// Pour changer un tarif, un seuil ou un délai : modifier UNIQUEMENT ce fichier.
// (cart.js garde une copie de secours, utilisée seulement si /api/prices ne répond pas.)

// Grilles [poids max en grammes, tarif TTC en €].
// France : grilles transporteurs 2026. Autres pays : UNIQUEMENT les tarifs de la page
// livraison (livraison.html, tableaux « International »), jusqu'à 10 kg.
// À CONFIRMER avec les tarifs transporteurs réels avant mise en production.
const MR_FR  = [[150,4.15],[250,4.15],[500,4.49],[1000,5.99],[2000,7.99],[5000,15.99],[10000,15.99],[20000,25.99],[30000,25.99]];
const COL_FR = [[250,6.30],[500,7.59],[750,9.29],[1000,9.59],[2000,11.19],[5000,17.39],[10000,25.29],[15000,31.99],[20000,35.99],[25000,37.99],[30000,39.59]];
const MR_BE_LU = [[500,4.60],[1000,5.40],[2000,6.80],[3000,7.10],[5000,11.30],[7000,13.30],[10000,14.40]];
const MR_DE    = [[500,6.80],[1000,7.20],[2000,8.10],[3000,9.00],[5000,10.80],[7000,12.60],[10000,15.30]];
const MR_NL    = [[500,5.55],[1000,6.05],[2000,7.05],[3000,7.95],[5000,11.30],[7000,13.30],[10000,14.40]];
const MR_ES_PT = [[500,10.40],[1000,10.40],[2000,12.00],[3000,12.00],[5000,13.70],[7000,16.10],[10000,21.60]];
const MR_IT    = [[500,12.50],[1000,12.50],[2000,12.50],[3000,16.10],[5000,16.10],[7000,22.20],[10000,22.20]];
const COL_ZONE_A = [[500,14.99],[1000,19.39],[2000,22.19],[5000,28.59],[10000,46.99]]; // zone A (UE)

export const SHIPPING = {
  // Livraison offerte : Mondial Relay uniquement, à partir de ce sous-total (avant code promo),
  // et uniquement dans ces pays.
  freeThreshold: 45,
  freeCarrier: 'mondial-relay',
  freeCountries: ['FR', 'BE', 'LU', 'DE', 'NL'],

  // Délais. Préparation = avant remise au transporteur. À CONFIRMER avant mise en production.
  dispatch: '24–48 h',
  carriers: {
    'mondial-relay': { name: 'Mondial Relay', mode: 'point relais', delay: '48–72 h', delayIntl: '3–6' },
    'colissimo':     { name: 'Colissimo',     mode: 'domicile',     delay: '24–48 h', delayIntl: '3–5' }
  },

  // Pays proposés au checkout, dans l'ordre d'affichage. null = transporteur non proposé.
  // Un pays absent de cette liste ne peut pas être commandé.
  countries: {
    FR: { name: 'France',     'mondial-relay': MR_FR,    'colissimo': COL_FR },
    BE: { name: 'Belgique',   'mondial-relay': MR_BE_LU, 'colissimo': COL_ZONE_A },
    LU: { name: 'Luxembourg', 'mondial-relay': MR_BE_LU, 'colissimo': COL_ZONE_A },
    DE: { name: 'Allemagne',  'mondial-relay': MR_DE,    'colissimo': COL_ZONE_A },
    NL: { name: 'Pays-Bas',   'mondial-relay': MR_NL,    'colissimo': COL_ZONE_A },
    ES: { name: 'Espagne',    'mondial-relay': MR_ES_PT, 'colissimo': COL_ZONE_A },
    IT: { name: 'Italie',     'mondial-relay': MR_IT,    'colissimo': COL_ZONE_A }
    // Suisse (CH) retirée temporairement : douane et TVA à régler. Pour la rouvrir :
    // CH: { name: 'Suisse', 'mondial-relay': null, 'colissimo': COL_ZONE_A }
    // (+ remettre l'option dans le menu Pays de checkout.html)
  },

  // Moyens de paiement affichés avant l'étape paiement.
  // N'afficher que ce qui est réellement actif dans Stripe.
  //   cards  : réseaux acceptés par l'élément carte Stripe (paiement.html). À CONFIRMER (Amex, CB).
  //   wallets: Apple Pay / Google Pay. Le code les gère (paiement.html), mais leur activation
  //            dépend du tableau de bord Stripe (domaine vérifié). Laisser false tant que ce
  //            n'est pas confirmé.
  payment: {
    cards: ['Visa', 'Mastercard', 'American Express', 'CB'],
    wallets: false
  }
};

// Poids réels des produits en grammes (source : Shopify)
export const PRODUCT_WEIGHTS = {
  'brosse-siwak': 60, 'tetes-recharges': 10, 'dentifrice-siwak': 75, 'pack-siwak-complet': 320,
  'gant-corps': 63, 'gant-visage': 18, 'pack-1an-full-body': 81, 'chouchou-soie': 15,
  'pack-tetes-x3': 30, 'pack-dentifrice-3m': 225, 'sac-cadeau': 30
};

// Frais de livraison. Renvoie null si le transporteur ne livre pas ce pays
// ou si le colis dépasse la dernière tranche de poids connue (commande refusée).
export function shippingCost(carrier, weightG, subtotal, country) {
  if (carrier !== 'colissimo') carrier = 'mondial-relay';
  const c = SHIPPING.countries[country || 'FR'];
  if (!c) return null;
  const grid = c[carrier];
  if (!grid) return null;
  if (carrier === SHIPPING.freeCarrier && subtotal >= SHIPPING.freeThreshold &&
      SHIPPING.freeCountries.includes(country || 'FR')) return 0;
  for (const [maxW, price] of grid) {
    if (weightG <= maxW) return price;
  }
  return null;
}

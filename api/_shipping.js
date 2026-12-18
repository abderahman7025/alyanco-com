// api/_shipping.js — SOURCE UNIQUE des frais, délais et moyens de paiement ALYA & CO.
//
// Tout le site lit ces valeurs :
//   - le serveur (calcul du montant à payer, api/_security.js) les importe directement ;
//   - les pages les reçoivent via /api/prices (window.ALYA_SHIPPING), lu par cart.js
//     pour la fiche produit, le tiroir panier, le panier, le checkout et le paiement.
// Pour changer un tarif, un seuil ou un délai : modifier UNIQUEMENT ce fichier.
// (cart.js garde une copie de secours, utilisée seulement si /api/prices ne répond pas.)

export const SHIPPING = {
  // Livraison offerte : Mondial Relay uniquement, à partir de ce sous-total (avant code promo)
  freeThreshold: 45,
  freeCarrier: 'mondial-relay',

  // Délais (jours ouvrés). Préparation = avant remise au transporteur.
  // À CONFIRMER avant mise en production.
  dispatch: '24–48 h',
  carriers: {
    'mondial-relay': {
      name: 'Mondial Relay',
      mode: 'point relais',
      delay: '48–72 h',
      // [poids max en grammes, tarif TTC en €] — France métropolitaine
      grid: [
        [150, 4.15], [250, 4.15], [500, 4.49], [1000, 5.99],
        [2000, 7.99], [5000, 15.99], [10000, 15.99], [20000, 25.99], [30000, 25.99]
      ]
    },
    'colissimo': {
      name: 'Colissimo',
      mode: 'domicile',
      delay: '24–48 h',
      grid: [
        [250, 6.30], [500, 7.59], [750, 9.29], [1000, 9.59], [2000, 11.19],
        [5000, 17.39], [10000, 25.29], [15000, 31.99], [20000, 35.99], [25000, 37.99], [30000, 39.59]
      ]
    }
  },

  // Moyens de paiement affichés avant l'étape paiement.
  // N'afficher que ce qui est réellement actif dans Stripe.
  //   cards  : réseaux acceptés par l'élément carte Stripe (paiement.html).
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

export function shippingCost(carrier, weightG, subtotal) {
  if (carrier !== 'colissimo') carrier = 'mondial-relay';
  if (carrier === SHIPPING.freeCarrier && subtotal >= SHIPPING.freeThreshold) return 0;
  const grid = SHIPPING.carriers[carrier].grid;
  for (const [maxW, price] of grid) {
    if (weightG <= maxW) return price;
  }
  return grid[grid.length - 1][1];
}

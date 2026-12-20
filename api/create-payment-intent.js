import { setCors, getClientIp, isRateLimited, computeExpectedTotal, checkBodySize, loadPromoCodes } from './_security.js';

export default async function handler(req, res) {
  setCors(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();
  if (!checkBodySize(req, res, 20)) return;

  // ── Rate limiting : 8 PaymentIntents / 10 min par IP ──────────
  const ip = getClientIp(req);
  if (await isRateLimited(`pi:${ip}`, 8, 600)) {
    return res.status(429).json({ error: 'Trop de tentatives. Réessayez dans quelques minutes.' });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return res.status(500).json({ error: 'Configuration manquante' });

  const { amount, orderNumber, delivery, totalWeight, items, carrier, promoCode, country } = req.body || {};
  // Pays de l'ADRESSE de livraison en priorité : c'est lui qui décide du tarif et de la gratuité
  const shipCountry = String((delivery && delivery.pays) || country || 'FR').toUpperCase().slice(0, 2);

  // ── Résoudre le taux de remise depuis le code promo (jamais depuis le client) ──
  let verifiedPromoRate = 0;
  if (promoCode && typeof promoCode === 'string') {
    const CODES = loadPromoCodes();
    const upperCode = promoCode.trim().toUpperCase().slice(0, 20);
    if (CODES[upperCode]) {
      verifiedPromoRate = CODES[upperCode].discount || 0;
    }
    // Code inconnu → on ignore silencieusement (pas d'erreur pour ne pas divulguer les codes valides)
  }

  // ── Vérification du montant côté serveur ──────────────────────
  if (items && Array.isArray(items)) {
    const expected = await computeExpectedTotal(items, carrier || 'mondial-relay', verifiedPromoRate, shipCountry);
    if (!expected.valid) {
      if (expected.reason === 'shipping') {
        return res.status(400).json({ error: 'Ce mode de livraison n\'est pas disponible pour ce pays ou ce poids. Revenez à l\'étape livraison pour en choisir un autre.' });
      }
      return res.status(400).json({ error: 'Panier invalide. Actualisez la page.' });
    }

    const clientAmount = parseFloat(amount);
    const diff = Math.abs(clientAmount - expected.total);

    // Tolérance de 0.02€ pour les arrondis flottants
    if (!Number.isFinite(clientAmount) || diff > 0.02) {
      console.warn(`[security] Montant différent: client=${clientAmount} serveur=${expected.total} IP=${ip}`);
      return res.status(409).json({ error: 'Les prix ont changé. Actualisez la page pour voir le montant à jour.' });
    }

    // Utiliser le montant calculé côté serveur (jamais le montant client)
    const amountCents = Math.round(expected.total * 100);

    return await createIntent(res, secretKey, amountCents, orderNumber, delivery, totalWeight);
  }

  // Fallback sans items : on rejette plutôt que d'accepter un montant arbitraire
  return res.status(400).json({ error: 'Liste des articles requise.' });
}

async function createIntent(res, secretKey, amountCents, orderNumber, delivery, totalWeight) {
  const params = new URLSearchParams();
  params.append('amount', String(amountCents));
  params.append('currency', 'eur');
  params.append('payment_method_types[]', 'card');

  params.append('metadata[site]', 'alyanco');
  if (orderNumber) params.append('metadata[orderNumber]', orderNumber);
  if (totalWeight) params.append('metadata[totalWeight]', String(totalWeight));

  if (delivery) {
    const fields = ['email', 'prenom', 'nom', 'tel', 'adresse', 'cp', 'ville', 'pays', 'shipping'];
    for (const f of fields) {
      if (delivery[f]) params.append(`metadata[${f}]`, String(delivery[f]).slice(0, 500));
    }
    params.append('metadata[shippingCost]', String(delivery.shippingCost || 0));
    // Point relais Mondial Relay (secours si l'email de commande se perd)
    const rp = delivery.relayPoint;
    if (rp && typeof rp === 'object') {
      if (rp.id)   params.append('metadata[relais_id]', String(rp.id).slice(0, 100));
      if (rp.name) params.append('metadata[relais_nom]', String(rp.name).slice(0, 200));
      const rpAddr = [rp.adresse, rp.cp, rp.ville].filter(Boolean).join(', ');
      if (rpAddr)  params.append('metadata[relais_adresse]', rpAddr.slice(0, 300));
    }
  }

  try {
    const response = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    const data = await response.json();
    if (!response.ok) return res.status(400).json({ error: data.error?.message || 'Erreur paiement' });
    return res.status(200).json({ clientSecret: data.client_secret });
  } catch (err) {
    console.error('[create-payment-intent]', err.message);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}

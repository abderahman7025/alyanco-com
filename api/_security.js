import { getPrices } from './_prices.js';
// api/_security.js — Utilitaires de sécurité partagés ALYA & CO.

const ALLOWED_ORIGIN = 'https://alyanco.com';
const ALLOWED_ORIGIN_WWW = 'https://www.alyanco.com';

// ── Limite taille du body (protection DoS) ───────────────────────
export function checkBodySize(req, res, maxKb = 50) {
  const len = parseInt(req.headers['content-length'] || '0', 10);
  if (len > maxKb * 1024) {
    res.status(413).json({ error: 'Requête trop volumineuse.' });
    return false;
  }
  return true;
}

// ── CORS strict ───────────────────────────────────────────────────
export function setCors(req, res) {
  const origin = req.headers.origin || '';
  if (origin === ALLOWED_ORIGIN || origin === ALLOWED_ORIGIN_WWW) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN_WWW);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');
}

// ── Validation email robuste ──────────────────────────────────────
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,}$/;
export function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_RE.test(email.trim()) && email.length <= 320;
}

// ── Rate limiting via Upstash Redis ──────────────────────────────
// Retourne true si la limite est dépassée, false si OK
export async function isRateLimited(key, maxRequests, windowSeconds) {
  const url   = process.env.upstash_redis_rest_KV_REST_API_URL   || process.env.UPSTASH_REDIS_REST_URL   || process.env.KV_REST_API_URL;
  const token = process.env.upstash_redis_rest_KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) return false; // fail open si Redis non configuré

  try {
    const rlKey = `rl:${key}`;

    // INCR atomique
    const incrRes = await fetch(`${url}/incr/${encodeURIComponent(rlKey)}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    });
    const { result: count } = await incrRes.json();

    // Si c'est le premier appel de la fenêtre, poser l'expiration
    if (count === 1) {
      await fetch(`${url}/expire/${encodeURIComponent(rlKey)}/${windowSeconds}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
    }

    return count > maxRequests;
  } catch (e) {
    console.error('[security] Rate limit check failed:', e.message);
    return false; // fail open
  }
}

// ── Obtenir l'IP du client ────────────────────────────────────────
export function getClientIp(req) {
  return (
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.headers['x-real-ip'] ||
    req.socket?.remoteAddress ||
    'unknown'
  );
}

// ── Vérifier qu'un PaymentIntent Stripe est succeeded + anti-replay ─
export async function verifyPaymentIntent(paymentIntentId, expectedAmountCents, stripeSecretKey, redisUrl, redisToken) {
  if (!paymentIntentId || typeof paymentIntentId !== 'string' || !paymentIntentId.startsWith('pi_')) {
    return { ok: false, reason: 'PaymentIntent ID invalide' };
  }

  // Anti-replay : vérifier que ce PI n'a pas déjà été utilisé
  if (redisUrl && redisToken) {
    const usedKey = `pi_used:${paymentIntentId}`;
    const checkRes = await fetch(`${redisUrl}/get/${encodeURIComponent(usedKey)}`, {
      headers: { Authorization: `Bearer ${redisToken}` }
    }).then(r => r.json()).catch(() => ({ result: null }));

    if (checkRes.result !== null) {
      return { ok: false, reason: 'Paiement déjà utilisé' };
    }
  }

  // Vérifier avec Stripe que le paiement est bien succeeded
  try {
    const stripeRes = await fetch(`https://api.stripe.com/v1/payment_intents/${encodeURIComponent(paymentIntentId)}`, {
      headers: { Authorization: `Bearer ${stripeSecretKey}` }
    });

    if (!stripeRes.ok) return { ok: false, reason: 'PaymentIntent introuvable' };

    const pi = await stripeRes.json();

    if (pi.status !== 'succeeded') {
      return { ok: false, reason: `Paiement non confirmé (status: ${pi.status})` };
    }

    // Vérifier que le montant correspond (tolérance 2 centimes)
    if (expectedAmountCents && Math.abs(pi.amount - expectedAmountCents) > 2) {
      return { ok: false, reason: `Montant incohérent: PI=${pi.amount} attendu=${expectedAmountCents}` };
    }

    // Marquer ce PI comme utilisé (TTL 30 jours)
    if (redisUrl && redisToken) {
      const usedKey = `pi_used:${paymentIntentId}`;
      await fetch(`${redisUrl}/set/${encodeURIComponent(usedKey)}/1/ex/2592000`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${redisToken}` }
      }).catch(() => {});
    }

    return { ok: true, amount: pi.amount };
  } catch (err) {
    console.error('[verifyPaymentIntent]', err.message);
    return { ok: false, reason: 'Erreur vérification paiement' };
  }
}

// ── Bloquer une IP pour une durée prolongée ───────────────────────
export async function blockIp(ip, durationSeconds, redisUrl, redisToken) {
  if (!redisUrl || !redisToken) return;
  const key = `blocked:${ip}`;
  await fetch(`${redisUrl}/set/${encodeURIComponent(key)}/1/ex/${durationSeconds}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${redisToken}` }
  }).catch(() => {});
}

export async function isIpBlocked(ip, redisUrl, redisToken) {
  if (!redisUrl || !redisToken) return false;
  const key = `blocked:${ip}`;
  const r = await fetch(`${redisUrl}/get/${encodeURIComponent(key)}`, {
    headers: { Authorization: `Bearer ${redisToken}` }
  }).then(r => r.json()).catch(() => ({ result: null }));
  return r.result !== null;
}

// ── Logger un événement de sécurité ──────────────────────────────
export async function logSecurityEvent(event, ip, detail, redisUrl, redisToken) {
  if (!redisUrl || !redisToken) return;
  const entry = JSON.stringify({ t: Date.now(), ip, event, detail });
  const key = `seclog:${Date.now()}:${Math.random().toString(36).slice(2)}`;
  await fetch(`${redisUrl}/set/${encodeURIComponent(key)}/${encodeURIComponent(entry)}/ex/604800`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${redisToken}` }
  }).catch(() => {});
}

// ── Sanitiser une chaîne (supprimer HTML/scripts) ─────────────────
export function sanitize(str, maxLen = 500) {
  if (typeof str !== 'string') return '';
  return str
    .slice(0, maxLen)
    .replace(/[<>]/g, '')
    .trim();
}

// ── Échapper les caractères HTML (pour les templates email) ───────
export function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

// ── Charger et valider un code promo depuis l'env ─────────────────
export function loadPromoCodes() {
  const CODES = {};
  const envCodes = process.env.PROMO_CODES;
  if (envCodes) {
    try {
      Object.assign(CODES, JSON.parse(envCodes));
    } catch { /* ignore */ }
  }
  if (Object.keys(CODES).length === 0) {
    CODES['ALYA10'] = { discount: 0.10, label: '-10%' };
  }
  return CODES;
}

// ── Grilles de frais de livraison (identique à cart.js) ──────────
const MR_TARIFS = [
  [150,4.15],[250,4.15],[500,4.49],[1000,5.99],
  [2000,7.99],[5000,15.99],[10000,15.99],[20000,25.99],[30000,25.99]
];
const COL_TARIFS = [
  [250,6.30],[500,7.59],[750,9.29],[1000,9.59],[2000,11.19],
  [5000,17.39],[10000,25.29],[15000,31.99],[20000,35.99],[25000,37.99],[30000,39.59]
];
const PRODUCT_WEIGHTS = {
  'brosse-siwak':60,'tetes-recharges':10,'dentifrice-siwak':75,'pack-siwak-complet':320,
  'gant-corps':63,'gant-visage':18,'pack-1an-full-body':81,'chouchou-soie':15,
  'pack-tetes-x3':30,'pack-dentifrice-3m':225,'sac-cadeau':30
};

function shippingCost(carrier, weightG) {
  const tarifs = carrier === 'colissimo' ? COL_TARIFS : MR_TARIFS;
  for (const [maxW, price] of tarifs) {
    if (weightG <= maxW) return price;
  }
  return tarifs[tarifs.length - 1][1];
}

// ── Calculer le total attendu côté serveur ────────────────────────
// Même calcul que paiement.html :
//   sous-total = somme(prix × qté)
//   livraison Mondial Relay offerte si sous-total (avant promo) >= 45 €
//   remise = arrondi(sous-total × taux) ; total = arrondi(sous-total − remise + livraison)
// promoRate : taux déjà vérifié par l'appelant (depuis loadPromoCodes, jamais depuis le navigateur).
export async function computeExpectedTotal(items, carrier, promoRate) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) return { valid: false };
  const prices = await getPrices();

  let subtotal = 0;
  let totalWeightG = 0;
  for (const item of items) {
    const p = prices[item && item.id];
    if (!p) return { valid: false }; // produit inconnu
    const qty = parseInt(item.qty, 10);
    if (!qty || qty < 1 || qty > 99) return { valid: false };
    subtotal += p.price * qty;
    totalWeightG += (PRODUCT_WEIGHTS[item.id] || 50) * qty;
  }

  const rate = Math.min(Math.max(parseFloat(promoRate) || 0, 0), 0.5);

  const isMondialRelay = carrier !== 'colissimo';
  const shipping = (isMondialRelay && subtotal >= 45) ? 0 : shippingCost(carrier, totalWeightG);
  const discount = Math.round(subtotal * rate * 100) / 100;
  const total = Math.round((subtotal - discount + shipping) * 100) / 100;
  return { subtotal, discount, shipping, total, valid: true };
}

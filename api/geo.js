// api/geo.js — Pays du visiteur, déduit de l'adresse IP par Vercel.
// GET /api/geo → { "country": "FR" }  (chaîne vide si inconnu)
// Sert uniquement à afficher ou non le bloc « livraison offerte » du panier.
export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const raw = String(req.headers['x-vercel-ip-country'] || '').toUpperCase();
  const country = /^[A-Z]{2}$/.test(raw) ? raw : '';
  // Réponse propre à chaque visiteur : jamais mise en cache partagé.
  res.setHeader('Cache-Control', 'private, no-store');
  return res.status(200).json({ country });
}

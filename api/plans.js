import { PLANS } from '../server/lib/config.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Group plans into CAT and NISM categories
  const catPlans = Object.values(PLANS).filter((p) => p.category === 'cat');
  const nismPlans = Object.values(PLANS).filter((p) => p.category === 'nism');

  return res.status(200).json({
    ok: true,
    plans: {
      cat: catPlans,
      nism: nismPlans
    }
  });
}

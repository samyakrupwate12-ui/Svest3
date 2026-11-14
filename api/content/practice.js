import { getAuthenticatedUser, authorizePracticeQuestion } from '../../server/lib/accessControl.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7).trim() : null;

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Authentication required. Please sign in to practice.' });
  }

  const { section, questionId } = req.body || {};
  if (!section || !questionId) {
    return res.status(400).json({ ok: false, error: 'Missing section or questionId' });
  }

  if (!['VARC', 'DILR', 'QA'].includes(section)) {
    return res.status(400).json({ ok: false, error: 'Invalid section' });
  }

  // Transactionally record and verify allowance
  const authResult = await authorizePracticeQuestion(user.id, section, questionId, token);

  if (!authResult.authorized) {
    return res.status(403).json({
      ok: false,
      error: 'Free practice limit reached',
      details: authResult
    });
  }

  return res.status(200).json({
    ok: true,
    authorized: true,
    isPaid: authResult.isPaid,
    usedCount: authResult.usedCount,
    maxAllowed: authResult.maxAllowed,
    alreadyUsed: authResult.alreadyUsed
  });
}

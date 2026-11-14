import { getAuthenticatedUser, authorizeSprintAccess } from '../../server/lib/accessControl.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7).trim() : null;

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Authentication required. Please sign in to access Daily Sprint.' });
  }

  const { day, startTrial } = req.query || {};
  const explicitStart = startTrial === 'true';

  const authResult = await authorizeSprintAccess(user.id, explicitStart, token);

  if (!authResult.authorized) {
    return res.status(403).json({
      ok: false,
      error: authResult.message || 'Access denied',
      details: authResult
    });
  }

  return res.status(200).json({
    ok: true,
    day: Number(day) || 1,
    accessInfo: authResult
  });
}

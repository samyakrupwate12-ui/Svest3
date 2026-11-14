import { getAuthenticatedUser, authorizeSprintAccess, getUserAccessState } from '../../server/lib/accessControl.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7).trim() : null;

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Authentication required' });
  }

  // Explicitly start 120-hour trial
  const result = await authorizeSprintAccess(user.id, true, token);
  const access = await getUserAccessState(user.id, token);

  return res.status(200).json({
    ok: true,
    trial: access.sprintTrial,
    authorized: result.authorized
  });
}

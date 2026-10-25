import { getAuthenticatedUser, getUserAccessState } from '../server/lib/accessControl.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(200).json({
      ok: true,
      access: await getUserAccessState(null)
    });
  }

  const access = await getUserAccessState(user.id);
  return res.status(200).json({
    ok: true,
    user: { id: user.id, email: user.email, fullName: user.fullName },
    access
  });
}

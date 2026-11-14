import { getAuthenticatedUser, authorizeCatPyqAccess, authorizeNismMockAccess } from '../../server/lib/accessControl.js';
import { getMockTestById, sanitizeQuestionsForExam } from '../../server/lib/contentStore.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { testId } = req.query || {};
  if (!testId) {
    return res.status(400).json({ ok: false, error: 'Missing testId query parameter' });
  }

  // 1. Authenticate user
  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7).trim() : null;

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({
      ok: false,
      error: 'Authentication required. Please sign in to access mock tests.'
    });
  }

  // 2. Authorize mock test access
  let authResult;
  if (testId.startsWith('cat-')) {
    authResult = await authorizeCatPyqAccess(user.id, testId, token);
  } else {
    authResult = await authorizeNismMockAccess(user.id, testId, token);
  }

  if (!authResult.authorized) {
    return res.status(403).json({
      ok: false,
      error: 'Access denied: paid subscription required',
      details: authResult
    });
  }

  // 3. Load mock test and sanitize answers
  const mockTest = await getMockTestById(testId);
  if (!mockTest) {
    return res.status(404).json({ ok: false, error: 'Mock test not found' });
  }

  // Sanitize questions so correct answers/explanations are never leaked during active test
  let sanitizedTest;
  if (mockTest.sections) {
    sanitizedTest = {
      ...mockTest,
      sections: {
        VARC: sanitizeQuestionsForExam(mockTest.sections.VARC),
        DILR: sanitizeQuestionsForExam(mockTest.sections.DILR),
        QA: sanitizeQuestionsForExam(mockTest.sections.QA)
      }
    };
  } else {
    sanitizedTest = {
      ...mockTest,
      questions: sanitizeQuestionsForExam(mockTest.questions)
    };
  }

  return res.status(200).json({
    ok: true,
    test: sanitizedTest,
    accessInfo: authResult
  });
}

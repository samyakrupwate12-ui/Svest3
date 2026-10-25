import { getAuthenticatedUser } from '../../server/lib/accessControl.js';
import { getMockTestById } from '../../server/lib/contentStore.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Authentication required' });
  }

  const { testId, answers = {}, timeTakenSeconds = 0 } = req.body || {};
  if (!testId) {
    return res.status(400).json({ ok: false, error: 'Missing testId' });
  }

  const mockTest = await getMockTestById(testId);
  if (!mockTest) {
    return res.status(404).json({ ok: false, error: 'Mock test not found' });
  }

  // Flatten questions if sectional
  let questions = [];
  if (mockTest.sections) {
    questions = [
      ...(mockTest.sections.VARC || []),
      ...(mockTest.sections.DILR || []),
      ...(mockTest.sections.QA || [])
    ];
  } else {
    questions = mockTest.questions || [];
  }

  // Grade test on the server
  let correct = 0;
  let incorrect = 0;
  let unattempted = 0;

  const marksPerQ = mockTest.marksPerQuestion ?? 1;
  const negMarking = mockTest.negativeMarking ?? 0;

  const questionEvaluations = questions.map((q) => {
    const qId = String(q.id);
    const userAns = answers[qId];
    const trueAns = q.correct ?? q.correctAnswer;
    const isAnswered = userAns !== undefined && userAns !== null && String(userAns).trim() !== '';

    let isCorrect = false;
    if (isAnswered) {
      if (String(userAns).trim().toLowerCase() === String(trueAns).trim().toLowerCase()) {
        isCorrect = true;
        correct += 1;
      } else {
        incorrect += 1;
      }
    } else {
      unattempted += 1;
    }

    return {
      id: q.id,
      text: q.text || q.questionText,
      options: q.options,
      topic: q.topic,
      userAnswer: userAns || null,
      correctAnswer: trueAns,
      isCorrect,
      isAnswered,
      explanation: q.explanation
    };
  });

  const rawScore = correct * marksPerQ - incorrect * negMarking;
  const maxScore = questions.length * marksPerQ;
  const percentage = maxScore > 0 ? (Math.max(rawScore, 0) / maxScore) * 100 : 0;
  const passingPercentage = mockTest.passingPercentage ?? 50;
  const passed = percentage >= passingPercentage;

  return res.status(200).json({
    ok: true,
    result: {
      testId,
      testName: mockTest.name,
      totalQuestions: questions.length,
      attempted: correct + incorrect,
      correct,
      incorrect,
      unattempted,
      score: Math.max(rawScore, 0),
      maxScore,
      percentage: Number(percentage.toFixed(2)),
      passed,
      timeTakenSeconds,
      submittedAt: new Date().toISOString(),
      evaluations: questionEvaluations
    }
  });
}

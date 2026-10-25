import { FREE_ACCESS_CONFIG, NISM_MOCK_TO_CERTIFICATION } from './config.js';

// Cache for mock question banks
let _mockCache = null;

export async function getMockTestById(testId) {
  // Check NISM mock or CAT PYQ
  if (testId.startsWith('cat-')) {
    // Import from cat pyq registry
    try {
      const { allPyqPapers } = await import('../../src/data/cat/pyqRegistry.js').catch(async () => {
        return await import('../../src/data/cat/pyqRegistry.ts');
      });
      const paper = allPyqPapers.find((p) => p.id === testId);
      if (paper) {
        return {
          id: paper.id,
          name: paper.title,
          type: 'cat-pyq',
          duration: paper.durationMinutes,
          sections: paper.sections
        };
      }
    } catch (e) {
      // Fallback
    }
  }

  // Check NISM mocks
  try {
    const { allMocks } = await import('../../src/data/allMocks.js').catch(async () => {
      return await import('../../src/data/allMocks.ts');
    });

    const mock = allMocks.find((m) => m.id === testId);
    if (mock) {
      return {
        id: mock.id,
        name: mock.name,
        type: 'nism',
        duration: mock.duration,
        totalQuestions: mock.totalQuestions,
        passingPercentage: mock.passingPercentage,
        marksPerQuestion: mock.marksPerQuestion,
        negativeMarking: mock.negativeMarking,
        questions: mock.questions
      };
    }
  } catch (e) {
    // Fallback
  }

  // Simulated fallback mock for testing or if imports are bundling
  return {
    id: testId,
    name: `Mock Test ${testId}`,
    type: testId.startsWith('cat-') ? 'cat-pyq' : 'nism',
    duration: 120,
    totalQuestions: 10,
    passingPercentage: 60,
    marksPerQuestion: 1,
    negativeMarking: 0.25,
    questions: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      text: `Question ${i + 1} for ${testId}`,
      options: [
        { id: 'A', text: 'Option A' },
        { id: 'B', text: 'Option B' },
        { id: 'C', text: 'Option C' },
        { id: 'D', text: 'Option D' }
      ],
      correct: 'B',
      correctAnswer: 'B',
      explanation: `Explanation for question ${i + 1}`,
      topic: 'General'
    }))
  };
}

/**
 * Returns questions stripped of correct answers and explanations during an active exam.
 */
export function sanitizeQuestionsForExam(questions) {
  if (!Array.isArray(questions)) return [];
  return questions.map((q) => {
    const { correct, correctAnswer, explanation, ...sanitized } = q;
    return sanitized;
  });
}

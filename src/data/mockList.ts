import mock1 from "./mocks/mock1.json";
import mock2 from "./mocks/mock2.json";
import mock3 from "./mocks/mock3.json";
import mock4 from "./mocks/mock4.json";
import mock5 from "./mocks/mock5.json";

/**
 * The five mock JSON files were authored independently and don't share one
 * shape at the top level:
 *
 *   mock1 -> [ { mock_id, title, questions:[25] } x4 ]                (array of wrapper objects)
 *   mock2 -> [ { mock_id, title, questions:[25] }, [14], [11], [50] ] (mixed: wrapper + bare arrays)
 *   mock3 -> [ {...question}, {...question}, ... ]                   (flat array, already correct)
 *   mock4 -> [ {...question}, {...question}, ... ]                   (flat array, already correct)
 *   mock5 -> { mock_test_title, questions:[100] }                    (single wrapper object, not an array)
 *
 * Previously `questions: mock1` etc. passed the raw import straight through,
 * so `.length` reported 4 (for mock1/mock2) or `undefined` (for mock5)
 * instead of the real question count. This helper walks any of the shapes
 * above and always returns a flat array of raw question objects.
 */
function extractQuestions(raw: any): any[] {
  if (Array.isArray(raw)) {
    return raw.flatMap((item) => {
      if (Array.isArray(item)) return item;                    // bare array chunk (mock2 elements 2-4)
      if (item && Array.isArray(item.questions)) return item.questions; // wrapper chunk (mock1, mock2 element 1)
      return [item];                                            // already a flat question object (mock3, mock4)
    });
  }
  if (raw && Array.isArray(raw.questions)) {
    return raw.questions;                                       // single wrapper object (mock5)
  }
  return [];
}

const mock1Questions = extractQuestions(mock1);
const mock2Questions = extractQuestions(mock2);
const mock3Questions = extractQuestions(mock3);
const mock4Questions = extractQuestions(mock4);
const mock5Questions = extractQuestions(mock5);

export const mocks = [
  {
    id: "mf-mock-1",
    name: "NISM Mutual Fund Mock Test 1",
    description: "Practice test for NISM Mutual Fund Certification",
    duration: 120,
    totalQuestions: mock1Questions.length,
    passingPercentage: 50,
    marksPerQuestion: 1,
    negativeMarking: 0,
    questions: mock1Questions
  },
  {
    id: "mf-mock-2",
    name: "NISM Mutual Fund Mock Test 2",
    description: "Practice test for NISM Mutual Fund Certification",
    duration: 120,
    totalQuestions: mock2Questions.length,
    passingPercentage: 50,
    marksPerQuestion: 1,
    negativeMarking: 0,
    questions: mock2Questions
  },
  {
    id: "mf-mock-3",
    name: "NISM Mutual Fund Mock Test 3",
    description: "Practice test for NISM Mutual Fund Certification",
    duration: 120,
    totalQuestions: mock3Questions.length,
    passingPercentage: 50,
    marksPerQuestion: 1,
    negativeMarking: 0,
    questions: mock3Questions
  },
  {
    id: "mf-mock-4",
    name: "NISM Mutual Fund Mock Test 4",
    description: "Practice test for NISM Mutual Fund Certification",
    duration: 120,
    totalQuestions: mock4Questions.length,
    passingPercentage: 50,
    marksPerQuestion: 1,
    negativeMarking: 0,
    questions: mock4Questions
  },
  {
    id: "mf-mock-5",
    name: "NISM Mutual Fund Mock Test 5",
    description: "Practice test for NISM Mutual Fund Certification",
    duration: 120,
    totalQuestions: mock5Questions.length,
    passingPercentage: 50,
    marksPerQuestion: 1,
    negativeMarking: 0,
    questions: mock5Questions
  }
];

// Turns a set of answers into a score out of 100, a band and the one area to fix first.

import { QUESTIONS, BANDS, FIRST_FIX, AREAS } from './questions.js';

// answers: { q1: 0, q2: 2, ... } where each value is the index of the chosen answer
export function scoreAnswers(answers) {
  const missing = QUESTIONS.filter((q) => !Number.isInteger(answers[q.id])).map((q) => q.id);
  if (missing.length) {
    throw new Error(`Unanswered: ${missing.join(', ')}`);
  }

  const areaTotals = {};
  let total = 0;

  for (const question of QUESTIONS) {
    const answer = question.answers[answers[question.id]];
    if (!answer) throw new Error(`No answer number ${answers[question.id]} for ${question.id}`);

    total += answer.points;
    areaTotals[question.area] ??= { points: 0, possible: 0 };
    areaTotals[question.area].points += answer.points;
    areaTotals[question.area].possible += 10;
  }

  // Ten questions at ten points each, so the total is already out of 100.
  const score = total;
  const band = BANDS.find((b) => score >= b.min && score <= b.max);

  // The weakest area is the lowest share of its possible points.
  // On a tie, the order in AREAS decides (tools, then information, then people).
  const weakest = Object.keys(AREAS).reduce((worst, area) => {
    const share = areaTotals[area].points / areaTotals[area].possible;
    const worstShare = areaTotals[worst].points / areaTotals[worst].possible;
    return share < worstShare ? area : worst;
  });

  return {
    score,
    band: band.key,
    bandLabel: band.label,
    message: band.message,
    weakestArea: weakest,
    weakestAreaLabel: AREAS[weakest],
    firstFix: FIRST_FIX[weakest],
    tags: ['quiz-safe-ai-score', `quiz-band-${band.key}`, `quiz-weakest-${weakest}`],
  };
}

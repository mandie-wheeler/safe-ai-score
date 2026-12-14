import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreAnswers } from '../src/score.js';
import { QUESTIONS } from '../src/questions.js';

const allFirst = Object.fromEntries(QUESTIONS.map((q) => [q.id, 0]));
const allLast = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.answers.length - 1]));

test('every safe answer scores 100 and lands in good shape', () => {
  const result = scoreAnswers(allFirst);
  assert.equal(result.score, 100);
  assert.equal(result.band, 'good-shape');
});

test('the worst answers land in at risk', () => {
  // q2's last answer is "we don't use any AI tools", which scores 10
  const result = scoreAnswers(allLast);
  assert.equal(result.score, 10);
  assert.equal(result.band, 'at-risk');
});

test('band edges are where the plan says', () => {
  // 4 safe answers (40) and 6 zero answers
  const answers = { ...allFirst, q5: 2, q6: 2, q7: 2, q8: 2, q9: 2, q10: 2 };
  assert.equal(scoreAnswers(answers).score, 40);
  assert.equal(scoreAnswers(answers).band, 'getting-there');
});

test('the weakest area is named with its first fix', () => {
  const answers = { ...allFirst, q7: 2, q8: 2, q9: 2 };
  const result = scoreAnswers(answers);
  assert.equal(result.weakestArea, 'people');
  assert.match(result.firstFix, /team chat/);
  assert.ok(result.tags.includes('quiz-weakest-people'));
});

test('an unanswered question is refused, not guessed', () => {
  const { q3, ...partial } = allFirst;
  assert.throws(() => scoreAnswers(partial), /Unanswered: q3/);
});

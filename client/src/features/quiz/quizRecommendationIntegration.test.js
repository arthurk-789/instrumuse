import assert from 'node:assert/strict';
import test from 'node:test';

import { instruments } from '../../data/instruments.js';
import { calculateRecommendations } from '../recommendations/calculateRecommendations.js';
import { mapQuizAnswersToPreferences } from './mapQuizAnswersToPreferences.js';
import { questions } from './questions.js';

const baseAnswers = {
  music: ['rockAlternative'],
  role: ['melodiesSolos'],
  noise: ['notImportant'],
  budget: ['from400To700'],
  portability: ['notImportant'],
  goal: ['playForMyself'],
  instrumentClass: ['notSure'],
  space: ['noConcern'],
  sound: ['notSure'],
  interaction: ['noPreference'],
  upkeep: ['noPreference'],
  early: ['notSure'],
  practice: ['notSure'],
};

function recommendationsFor(answers) {
  return calculateRecommendations(mapQuizAnswersToPreferences(answers));
}

function resultFor(results, instrumentId) {
  const result = results.find((item) => item.instrumentId === instrumentId);
  assert.ok(result, `Expected a recommendation for ${instrumentId}`);
  return result;
}

function rankOf(results, instrumentId) {
  const rank = results.findIndex((item) => item.instrumentId === instrumentId);
  assert.notEqual(rank, -1, `Expected ${instrumentId} in the ranking`);
  return rank;
}

function assertStructuredRanking(results) {
  assert.equal(results.length, instruments.length);
  assert.equal(new Set(results.map((item) => item.instrumentId)).size, instruments.length);

  results.forEach((result, index) => {
    assert.equal(typeof result.instrumentName, 'string');
    assert.ok(result.instrumentName.length > 0);
    assert.ok(Number.isFinite(result.score) && result.score >= 0 && result.score <= 1);
    if (index > 0) assert.ok(results[index - 1].score >= result.score);

    assert.equal(typeof result.categoryScores, 'object');
    for (const category of ['musical', 'practical', 'goals']) {
      const score = result.categoryScores[category];
      assert.ok(score === null || (Number.isFinite(score) && score >= 0 && score <= 1));
    }
    for (const field of ['strengths', 'tradeoffs', 'constraints', 'explanationFactors']) {
      assert.ok(Array.isArray(result[field]), `${field} should be an array`);
    }
    assert.ok(Number.isFinite(result.confidence.score));
    assert.ok(result.confidence.score >= 0 && result.confidence.score <= 1);
  });
}

test('quiet rock answers favor electric guitar over acoustic drums and explain the noise tradeoff', () => {
  const results = recommendationsFor({
    ...baseAnswers,
    noise: ['veryImportant'],
    portability: ['somewhatImportant'],
    goal: ['playWithOthers'],
  });

  assertStructuredRanking(results);
  assert.ok(rankOf(results, 'electric-guitar') < rankOf(results, 'drums'));
  assert.ok(resultFor(results, 'drums').constraints.some((constraint) =>
    constraint.factor === 'quietPractice' && constraint.conflict && constraint.severity === 'high'
  ));
  assert.ok(resultFor(results, 'drums').tradeoffs.some((factor) => factor.factor === 'quietPractice'));
});

test('singer-songwriter answers favor accompanying instruments and surface the combined goal', () => {
  const results = recommendationsFor({
    ...baseAnswers,
    music: ['pop'],
    role: ['chordsAccompaniment'],
    portability: ['somewhatImportant'],
    goal: ['writeMusic', 'singWhilePlaying'],
  });

  assert.ok(['acoustic-guitar', 'piano-digital-keyboard'].includes(results[0].instrumentId));
  assert.ok(rankOf(results, 'acoustic-guitar') < rankOf(results, 'drums'));
  assert.ok(rankOf(results, 'piano-digital-keyboard') < rankOf(results, 'drums'));
  assert.ok(resultFor(results, 'acoustic-guitar').explanationFactors.some((factor) =>
    factor.factor === 'singingSongwritingSynergy' && factor.source === 'interaction'
  ));
});

test('rhythm and band answers favor bass and drums over acoustic guitar', () => {
  const results = recommendationsFor({
    ...baseAnswers,
    music: ['rnbFunk'],
    role: ['rhythmGroove'],
    budget: ['over700'],
    goal: ['playWithOthers'],
  });

  assert.ok(rankOf(results, 'bass-guitar') < rankOf(results, 'acoustic-guitar'));
  assert.ok(rankOf(results, 'drums') < rankOf(results, 'acoustic-guitar'));
  assert.ok(resultFor(results, 'bass-guitar').explanationFactors.some((factor) =>
    factor.factor === 'musicalRoles.rhythmicRole'
  ));
});

test('existing classical, melody and portability answers bring violin into the leading matches', () => {
  const results = recommendationsFor({
    ...baseAnswers,
    music: ['classical'],
    portability: ['veryImportant'],
    goal: ['performSolo'],
  });
  const violin = resultFor(results, 'violin');

  assertStructuredRanking(results);
  assert.ok(rankOf(results, 'violin') < 3);
  assert.ok(rankOf(results, 'violin') < rankOf(results, 'electric-guitar'));
  assert.ok(violin.strengths.some((factor) => factor.factor === 'genres.classical'));
  assert.ok(violin.explanationFactors.some((factor) => factor.factor === 'practical.portability'));
});

test('existing jazz/funk melody and ensemble answers bring saxophone into the leading matches', () => {
  const results = recommendationsFor({
    ...baseAnswers,
    music: ['jazzBlues', 'rnbFunk'],
    budget: ['over700'],
    portability: ['somewhatImportant'],
    goal: ['playWithOthers', 'performSolo'],
  });
  const saxophone = resultFor(results, 'saxophone');

  assertStructuredRanking(results);
  assert.ok(rankOf(results, 'saxophone') < 3);
  assert.ok(rankOf(results, 'saxophone') < rankOf(results, 'acoustic-guitar'));
  assert.ok(saxophone.explanationFactors.some((factor) =>
    factor.factor === 'genres.jazz' && factor.impact > 0
  ));
  // The quiz's open-ended budget is deliberately conservative, not unlimited.
  assert.ok(saxophone.constraints.some((constraint) =>
    constraint.factor === 'startingCost' && constraint.severity === 'medium'
  ));
});

test('very quiet practice lowers violin/saxophone fit through the current quiz mapping', () => {
  const answers = {
    ...baseAnswers,
    music: ['classical', 'jazzBlues'],
    budget: ['over700'],
    portability: ['somewhatImportant'],
    goal: ['performSolo'],
  };
  const unrestricted = recommendationsFor(answers);
  const quiet = recommendationsFor({ ...answers, noise: ['veryImportant'] });

  for (const instrumentId of ['violin', 'saxophone']) {
    const result = resultFor(quiet, instrumentId);
    assert.ok(result.score < resultFor(unrestricted, instrumentId).score);
    assert.ok(rankOf(quiet, 'piano-digital-keyboard') < rankOf(quiet, instrumentId));
    assert.ok(result.constraints.some((constraint) =>
      constraint.factor === 'quietPractice' && constraint.conflict
    ));
  }
});

test('under-$200 answers mark unaffordable instruments without discarding all matches', () => {
  const budgetAnswers = { ...baseAnswers, budget: ['under200'] };
  const constrained = recommendationsFor(budgetAnswers);
  const generous = recommendationsFor({ ...budgetAnswers, budget: ['over700'] });

  assertStructuredRanking(constrained);
  for (const instrumentId of ['bass-guitar', 'drums', 'violin', 'saxophone']) {
    const result = resultFor(constrained, instrumentId);
    assert.ok(result.constraints.some((constraint) =>
      constraint.factor === 'startingCost' && constraint.conflict && constraint.severity === 'high'
    ));
    assert.ok(result.score < resultFor(generous, instrumentId).score);
  }
  assert.ok(constrained.some((result) => !result.constraints.some((constraint) =>
    constraint.factor === 'startingCost' && constraint.conflict
  )));
});

test('each valid quiz option completes the full mapper-to-engine path, including Other', () => {
  for (const question of questions) {
    for (const option of question.options) {
      const answers = { ...baseAnswers, [question.id]: [option.value] };
      const results = recommendationsFor(answers);
      assertStructuredRanking(results);
    }
  }

  const otherOnly = recommendationsFor({ ...baseAnswers, music: ['other'] });
  assert.equal(otherOnly[0].categoryScores.musical !== null, true);
  assert.ok(otherOnly.every((result) => Number.isFinite(result.score)));
  assertStructuredRanking(recommendationsFor({
    ...baseAnswers,
    music: ['other', 'pop'],
    goal: ['writeMusic', 'singWhilePlaying'],
  }));
});

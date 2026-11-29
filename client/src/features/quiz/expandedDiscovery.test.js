import assert from 'node:assert/strict';
import test from 'node:test';

import { questionWeightTiers, recommendationConfig } from '../../data/recommendationConfig.js';
import { calculateRecommendations } from '../recommendations/calculateRecommendations.js';
import { selectDisplayedMatches } from '../recommendations/selectDisplayedMatches.js';
import { mapQuizAnswersToPreferences } from './mapQuizAnswersToPreferences.js';
import { questions } from './questions.js';

const baseAnswers = {
  music: ['jazzBlues', 'classical'],
  role: ['melodiesSolos'],
  instrumentClass: ['notSure'],
  goal: ['playWithOthers'],
  noise: ['notImportant'],
  budget: ['from400To700'],
  portability: ['notImportant'],
  space: ['noConcern'],
  sound: ['notSure'],
  upkeep: ['noPreference'],
  early: ['notSure'],
  practice: ['notSure'],
};

function evaluate(overrides = {}) {
  const preferences = mapQuizAnswersToPreferences({ ...baseAnswers, ...overrides });
  const ranked = calculateRecommendations(preferences);
  const displayed = selectDisplayedMatches(ranked, preferences.discoveryClass);
  return { ranked, displayed };
}

function instrumentResult(ranked, id) {
  const result = ranked.find(({ instrumentId }) => instrumentId === id);
  assert.ok(result, `Missing ${id} from ranking`);
  return result;
}

test('the 12-question quiz asks about music before offering six beginner-friendly ways to play', () => {
  assert.equal(questions.length, 12);
  assert.deepEqual(questions.slice(0, 3).map(({ id }) => id), ['music', 'role', 'instrumentClass']);
  const classQuestion = questions.find(({ id }) => id === 'instrumentClass');
  assert.equal(classQuestion.multiple, false);
  assert.equal(classQuestion.tier, 'core');
  assert.deepEqual(classQuestion.options.map(({ label }) => label), [
    'Playing with strings',
    'Creating smooth, flowing sounds',
    'Pressing keys',
    'Playing rhythms',
    'Using your breath',
    "I'm not sure yet",
  ]);
  assert.ok(classQuestion.options.every(({ description }) => typeof description === 'string' && description.length > 0));
});

test('each playing preference gives its classes one core bonus and a plain-language explanation', () => {
  const { ranked: neutral } = evaluate();
  const cases = [
    ['plucked-strings', ['plucked-strings'], 'strumming or plucking strings'],
    ['bowed-strings', ['bowed-strings'], 'creating smooth sounds with a bow'],
    ['keys', ['keys'], 'pressing keys to make music'],
    ['percussion', ['percussion'], 'playing rhythms with your hands or sticks'],
    ['breath', ['woodwind', 'brass'], 'shaping sound with your breath'],
  ];
  for (const [answer, classes, explanation] of cases) {
    const { ranked, displayed } = evaluate({ instrumentClass: [answer] });
    assert.ok(displayed.some(({ discoveryClass }) => classes.includes(discoveryClass)));

    for (const match of ranked) {
      const before = instrumentResult(neutral, match.instrumentId);
      assert.equal(match.debug.baseScore, before.debug.baseScore);
      assert.deepEqual(match.constraints, before.constraints);
      assert.deepEqual(match.confidence, before.confidence);
      assert.equal(before.debug.classBonus, 0);
      const expectedBonus = classes.includes(match.discoveryClass) ? recommendationConfig.discovery.classBonus : 0;
      assert.equal(match.debug.classBonus, expectedBonus);
      assert.equal(match.score, Math.min(1, before.score + expectedBonus));
      const factors = match.explanationFactors.filter(({ source }) => source === 'classPreference');
      assert.equal(factors.length, Number(expectedBonus > 0));
      if (expectedBonus > 0) {
        assert.equal(factors[0].tier, 'core');
        assert.equal(factors[0].label, `Fits your interest in ${explanation}`);
      }
    }
  }
});

test('trumpet is competitive for a jazz ensemble player who likes using breath', () => {
  const { ranked, displayed } = evaluate({ music: ['jazzBlues'], instrumentClass: ['breath'] });
  const trumpet = instrumentResult(ranked, 'trumpet');
  assert.ok(ranked.indexOf(trumpet) < recommendationConfig.discovery.matchCount);
  assert.ok(displayed.includes(trumpet));
  assert.ok(trumpet.debug.classBonus > 0);
  assert.equal(trumpet.constraints.some(({ conflict }) => conflict), false);
});

test('genre and sound can distinguish wind and brass even when both displayed scores reach the cap', () => {
  const instrumentClass = ['breath'];
  const { ranked: jazz } = evaluate({ instrumentClass, music: ['jazzBlues'], sound: ['powerful'] });
  const { ranked: classical } = evaluate({ instrumentClass, music: ['classical'], sound: ['bright-breathy'] });

  assert.ok(jazz.indexOf(instrumentResult(jazz, 'trumpet')) < jazz.indexOf(instrumentResult(jazz, 'clarinet')));
  const flute = instrumentResult(classical, 'flute');
  const trumpet = instrumentResult(classical, 'trumpet');
  assert.equal(flute.score, 1);
  assert.equal(trumpet.score, 1);
  assert.ok(classical.indexOf(flute) < classical.indexOf(trumpet));
});

test('requiring headphones outweighs a breath preference without hiding the conflict', () => {
  const preferences = { music: ['jazzBlues'], instrumentClass: ['breath'] };
  const { ranked: unrestricted } = evaluate(preferences);
  const { ranked, displayed } = evaluate({ ...preferences, noise: ['headphonesRequired'] });
  const trumpet = instrumentResult(ranked, 'trumpet');
  const before = instrumentResult(unrestricted, 'trumpet');

  assert.equal(trumpet.debug.classBonus, before.debug.classBonus);
  assert.ok(trumpet.debug.classBonus > 0);
  assert.ok(before.score - trumpet.score > trumpet.debug.classBonus);
  assert.ok(trumpet.constraints.some(({ factor, conflict, severity }) =>
    factor === 'headphoneSupport' && conflict && severity === 'high'
  ));
  assert.ok(trumpet.tradeoffs.some(({ factor }) => factor === 'headphoneSupport'));
  assert.notEqual(ranked[0], trumpet);
  assert.equal(displayed[0], ranked[0]);
  const bestBreathMatch = ranked.find(({ discoveryClass }) => ['woodwind', 'brass'].includes(discoveryClass));
  assert.ok(displayed.includes(bestBreathMatch));
  assert.ok(bestBreathMatch.constraints.some(({ factor, conflict }) => factor === 'headphoneSupport' && conflict));
});

test('ukulele is competitive for portable, casual singing accompaniment on a tight budget', () => {
  const { ranked } = evaluate({
    music: ['pop', 'folkCountry'],
    role: ['chordsAccompaniment'],
    goal: ['casualHobby', 'singWhilePlaying'],
    budget: ['under200'],
    portability: ['veryImportant'],
    practice: ['short'],
  });
  const ukulele = instrumentResult(ranked, 'ukulele');
  assert.ok(ranked.indexOf(ukulele) < recommendationConfig.discovery.matchCount);
  assert.ok(ukulele.score > instrumentResult(ranked, 'drums').score);
  assert.ok(ukulele.score > instrumentResult(ranked, 'clarinet').score);
  assert.equal(ukulele.constraints.some(({ conflict }) => conflict), false);
});

test('a portable classical lead player can still see several plausible instruments', () => {
  const { ranked, displayed } = evaluate({
    music: ['classical'],
    goal: ['performSolo'],
    portability: ['veryImportant'],
  });
  const plausible = ['violin', 'flute', 'clarinet', 'piano-digital-keyboard'];
  const electricGuitar = instrumentResult(ranked, 'electric-guitar');
  assert.ok(plausible.every((id) => instrumentResult(ranked, id).score > electricGuitar.score));
  assert.ok(displayed.filter(({ instrumentId }) => plausible.includes(instrumentId)).length >= 2);
  assert.deepEqual(displayed, ranked.slice(0, recommendationConfig.discovery.matchCount));
});

test('the practice-style nuance has much less influence than an explicit quiet-practice need', () => {
  const scenario = { instrumentClass: ['breath'], practice: ['regular'] };
  const { ranked: baseline } = evaluate(scenario);
  const { ranked: withShortSessions } = evaluate({ ...scenario, practice: ['short'] });
  const { ranked: withHeadphones } = evaluate({ ...scenario, noise: ['headphonesRequired'] });
  const score = (ranking, id) => instrumentResult(ranking, id).score;
  const scoreGap = (ranking) => score(ranking, 'trumpet') - score(ranking, 'electric-guitar');
  const nuanceShift = Math.abs(scoreGap(withShortSessions) - scoreGap(baseline));
  const coreShift = Math.abs(scoreGap(withHeadphones) - scoreGap(baseline));
  const nuanceLimit = recommendationConfig.discovery.refinementScale * questionWeightTiers.nuance;
  const maximumPracticeChange = Math.max(...baseline.map(({ instrumentId, score: originalScore }) =>
    Math.abs(score(withShortSessions, instrumentId) - originalScore)
  ));

  assert.ok(maximumPracticeChange <= nuanceLimit + Number.EPSILON);
  assert.ok(coreShift > 0.15 && coreShift > 5 * nuanceShift);
  assert.ok(withHeadphones.findIndex(({ instrumentId }) => instrumentId === 'trumpet')
    > baseline.findIndex(({ instrumentId }) => instrumentId === 'trumpet'));
});

test('detailed answers refine the existing core scores without weakening practical constraints', () => {
  const core = { noise: ['headphonesRequired'], budget: ['from200To400'], portability: ['veryImportant'] };
  const { ranked: baseline } = evaluate(core);
  const { ranked } = evaluate({
    ...core,
    space: ['compact'],
    sound: ['bright-breathy'],
    upkeep: ['minimal'],
    early: ['challenge'],
    practice: ['short'],
  });
  for (const result of ranked) {
    const before = instrumentResult(baseline, result.instrumentId);
    assert.equal(result.debug.baseScore, before.debug.baseScore);
    assert.deepEqual(result.constraints, before.constraints);
    assert.ok(Math.abs(result.score - before.score) <= recommendationConfig.discovery.maxRefinementAdjustment + Number.EPSILON);
  }
  assert.ok(ranked.some(({ debug }) => debug.refinementAdjustment !== 0));
});

test('supporting and minor signals are debugged by tier without making nuance a lead reason', () => {
  const { ranked } = evaluate({ space: ['compact'], sound: ['bright-breathy'], practice: ['short'] });
  const flute = instrumentResult(ranked, 'flute');
  assert.ok(flute.explanationFactors.some(({ questionId, tier }) => questionId === 'space' && tier === 'supporting'));
  const soundTier = questions.find(({ id }) => id === 'sound').tier;
  assert.ok(flute.explanationFactors.some(({ questionId, tier, impact }) => questionId === 'sound' && tier === soundTier && impact > 0));
  assert.ok(flute.explanationFactors.some(({ questionId, tier }) => questionId === 'practice' && tier === 'nuance'));
  assert.ok([...flute.strengths, ...flute.tradeoffs].every(({ tier }) => tier !== 'nuance'));
  assert.ok(Math.abs(flute.debug.refinementAdjustment) <= recommendationConfig.discovery.maxRefinementAdjustment);
});

test('the removed interaction question contributes no preference or scoring factor', () => {
  assert.ok(questions.every(({ id }) => id !== 'interaction'));
  assert.throws(() => mapQuizAnswersToPreferences({ ...baseAnswers, interaction: ['breath'] }), /Unknown quiz question: interaction/);
  const { ranked } = evaluate({ instrumentClass: ['breath'] });
  assert.ok(ranked.every(({ explanationFactors }) => !explanationFactors.some(({ questionId }) => questionId === 'interaction')));
});

test('class coverage replaces only the last displayed slot and never changes scores or ranked objects', () => {
  const ranked = [
    { instrumentId: 'a', discoveryClass: 'keys', score: 0.97 },
    { instrumentId: 'b', discoveryClass: 'plucked-strings', score: 0.86 },
    { instrumentId: 'c', discoveryClass: 'percussion', score: 0.82 },
    { instrumentId: 'd', discoveryClass: 'woodwind', score: 0.71, tradeoffs: ['Practice volume'] },
    { instrumentId: 'e', discoveryClass: 'woodwind', score: 0.62 },
  ];
  ranked.forEach(Object.freeze);
  Object.freeze(ranked);

  const withCoverage = selectDisplayedMatches(ranked, 'woodwind', 3);
  assert.equal(withCoverage.length, 3);
  assert.equal(withCoverage[0], ranked[0]);
  assert.equal(withCoverage[1], ranked[1]);
  assert.equal(withCoverage[2], ranked[3]);
  assert.equal(withCoverage[2].score, 0.71);
  assert.deepEqual(withCoverage[2].tradeoffs, ['Practice volume']);
  assert.deepEqual(selectDisplayedMatches(ranked, 'woodwind', 1), [ranked[0]]);
  assert.deepEqual(selectDisplayedMatches(ranked, 'breath', 3), withCoverage);
  const withBrassFirst = [...ranked.slice(0, 3), { instrumentId: 'f', discoveryClass: 'brass', score: 0.8 }, ...ranked.slice(3)];
  assert.equal(selectDisplayedMatches(withBrassFirst, 'breath')[2], withBrassFirst[3]);
  assert.deepEqual(selectDisplayedMatches(withBrassFirst, 'breath', 4), withBrassFirst.slice(0, 4));
  for (const choice of ['keys', 'brass', undefined]) {
    assert.deepEqual(selectDisplayedMatches(ranked, choice, 3), ranked.slice(0, 3));
  }
});

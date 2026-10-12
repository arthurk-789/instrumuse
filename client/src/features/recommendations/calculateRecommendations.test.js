import assert from 'node:assert/strict';
import test from 'node:test';

import { instruments } from '../../data/instruments.js';
import { calculateRecommendations } from './calculateRecommendations.js';

const preference = (desired, importance) => ({ desired, importance });

function recommendationFor(results, instrumentId) {
  const recommendation = results.find((result) => result.instrumentId === instrumentId);
  assert.ok(recommendation, `Expected a recommendation for ${instrumentId}`);
  return recommendation;
}

function rankingOf(results, instrumentId) {
  const ranking = results.findIndex((result) => result.instrumentId === instrumentId);
  assert.notEqual(ranking, -1, `Expected ${instrumentId} in the ranking`);
  return ranking;
}

const apartmentRockBeginner = {
  genres: { rock: 1, metal: 0.8 },
  musicalRoles: {
    melodicRole: preference(0.9, 0.7),
    ensemblePotential: preference(1, 0.8),
  },
  practical: {
    startingCost: { maximum: 450, importance: 0.7 },
    spaceEfficiency: preference(1, 0.9),
    volumeControl: preference(1, 1),
    headphoneSupport: { desired: 1, importance: 1, required: true },
  },
  lifestyle: { apartmentSuitability: preference(1, 0.9) },
  goals: { playInBand: preference(1, 0.9) },
};

test('ranks every canonical instrument with bounded, explainable scores', () => {
  const results = calculateRecommendations(apartmentRockBeginner);

  assert.equal(results.length, instruments.length);
  assert.equal(new Set(results.map((result) => result.instrumentId)).size, instruments.length);
  assert.deepEqual(
    new Set(results.map((result) => result.instrumentId)),
    new Set(instruments.map((instrument) => instrument.id)),
  );

  for (let index = 0; index < results.length; index += 1) {
    const result = results[index];
    assert.ok(result.score >= 0 && result.score <= 1);
    assert.ok(index === 0 || results[index - 1].score >= result.score);

    for (const category of [
      'musical',
      'practical',
      'goals',
      'learning',
      'lifestyle',
      'beginnerExperience',
    ]) {
      const categoryScore = result.categoryScores[category];
      if (categoryScore !== null) {
        assert.ok(categoryScore >= 0);
        assert.ok(categoryScore <= 1);
      }
    }

    for (const key of ['strengths', 'tradeoffs', 'constraints', 'explanationFactors']) {
      assert.ok(Array.isArray(result[key]), `${key} should be an array`);
    }

    assert.equal(typeof result.confidence.score, 'number');
    assert.ok(result.confidence.score >= 0 && result.confidence.score <= 1);
    assert.equal(typeof result.debug.baseScore, 'number');
    assert.equal(typeof result.debug.constraintAdjustment, 'number');
    assert.equal(typeof result.debug.interactionAdjustment, 'number');
    assert.equal(result.debug.finalScore, result.score);
  }

  assert.ok(results.some((result) => result.strengths.length > 0));
  assert.ok(results.some((result) => result.tradeoffs.length > 0));
  assert.equal(results[0].categoryScores.learning, null);
  assert.equal(results[0].categoryScores.beginnerExperience, null);
});

test('apartment rock beginner: electric guitar fits while acoustic drums conflict with quiet practice', () => {
  const results = calculateRecommendations(apartmentRockBeginner);
  const electricGuitar = recommendationFor(results, 'electric-guitar');
  const drums = recommendationFor(results, 'drums');

  assert.ok(rankingOf(results, 'electric-guitar') < rankingOf(results, 'drums'));
  assert.ok(electricGuitar.score > drums.score);
  assert.ok(drums.debug.constraintAdjustment < electricGuitar.debug.constraintAdjustment);
  assert.ok(drums.constraints.some((constraint) =>
    constraint.factor === 'headphoneSupport' && constraint.conflict && constraint.severity === 'high'
  ));
  assert.ok(drums.constraints.some((constraint) =>
    constraint.factor === 'spaceEfficiency' && constraint.conflict
  ));
});

test('singer-songwriter: acoustic guitar or keyboard ranks strongly', () => {
  const results = calculateRecommendations({
    genres: { pop: 0.8, folkCountry: 0.9 },
    musicalRoles: {
      singingAccompaniment: preference(1, 1),
      songwritingUtility: preference(1, 0.9),
      soloPotential: preference(1, 0.8),
    },
    practical: { startingCost: { maximum: 450, importance: 0.7 } },
    goals: {
      accompanyVocals: preference(1, 1),
      songwriting: preference(1, 1),
      performSolo: preference(1, 0.7),
    },
  });

  assert.ok(
    ['acoustic-guitar', 'piano-digital-keyboard'].includes(results[0].instrumentId),
    'A singer-songwriter should be led toward an accompanying instrument',
  );
  assert.ok(rankingOf(results, 'acoustic-guitar') < rankingOf(results, 'drums'));
  assert.ok(rankingOf(results, 'piano-digital-keyboard') < rankingOf(results, 'drums'));
});

test('rhythm and band focus: bass and drums beat acoustic guitar', () => {
  const results = calculateRecommendations({
    genres: { funk: 1, rnb: 0.9, rock: 0.7 },
    musicalRoles: {
      rhythmicRole: preference(1, 1),
      bassRole: preference(0.8, 0.6),
      ensemblePotential: preference(1, 0.9),
    },
    practical: { startingCost: { maximum: 800, importance: 0.3 } },
    goals: {
      playInBand: preference(1, 1),
      jamWithOthers: preference(1, 0.9),
    },
  });

  assert.ok(rankingOf(results, 'bass-guitar') < rankingOf(results, 'acoustic-guitar'));
  assert.ok(rankingOf(results, 'drums') < rankingOf(results, 'acoustic-guitar'));
});

test('quiet casual beginner: headphone-capable keyboard benefits over acoustic drums', () => {
  const results = calculateRecommendations({
    practical: {
      startingCost: { maximum: 500, importance: 0.7 },
      volumeControl: preference(1, 1),
      spaceEfficiency: preference(1, 0.8),
      headphoneSupport: { desired: 1, importance: 1, required: true },
    },
    lifestyle: {
      apartmentSuitability: preference(1, 1),
      shortSessionSuitability: preference(1, 0.9),
      lowFrictionPractice: preference(1, 0.9),
    },
    goals: { casualHobby: preference(1, 0.8) },
  });

  assert.ok(
    rankingOf(results, 'piano-digital-keyboard') < rankingOf(results, 'drums'),
  );
  assert.ok(
    rankingOf(results, 'piano-digital-keyboard') < rankingOf(results, 'acoustic-guitar'),
  );
  assert.ok(recommendationFor(results, 'drums').constraints.some((constraint) =>
    constraint.factor === 'headphoneSupport' && constraint.conflict
  ));
});

test('increasing quiet-practice importance materially lowers the fit of drums', () => {
  const shared = {
    genres: { rock: 1, metal: 0.8 },
    goals: { playInBand: preference(1, 0.9) },
  };
  const lowPriority = recommendationFor(calculateRecommendations({
    ...shared,
    practical: { volumeControl: preference(1, 0.1) },
  }), 'drums');
  const highPriority = recommendationFor(calculateRecommendations({
    ...shared,
    practical: { volumeControl: preference(1, 1) },
  }), 'drums');

  assert.ok(highPriority.score < lowPriority.score);
  assert.ok(highPriority.debug.constraintAdjustment <= lowPriority.debug.constraintAdjustment);
});

test('a lone low-priority preference does not become full-strength', () => {
  const withPortability = (importance) => recommendationFor(calculateRecommendations({
    practical: { portability: preference(1, importance) },
  }), 'drums');

  assert.ok(withPortability(1).score < withPortability(0.1).score);
});

test('lowering the budget below minimum adds a cost conflict and lowers fit', () => {
  const withBudget = (maximum) => calculateRecommendations({
    genres: { rock: 1 },
    practical: { startingCost: { maximum, importance: 1 } },
  });
  const generousBudget = recommendationFor(withBudget(800), 'drums');
  const constrainedBudget = recommendationFor(withBudget(150), 'drums');

  assert.ok(constrainedBudget.score < generousBudget.score);
  assert.ok(constrainedBudget.debug.constraintAdjustment < generousBudget.debug.constraintAdjustment);
  assert.ok(constrainedBudget.constraints.some((constraint) =>
    constraint.factor === 'startingCost' && constraint.conflict && constraint.severity === 'high'
  ));
});

test('increasing the band goal favors bass relative to acoustic guitar', () => {
  const withBandImportance = (importance) => calculateRecommendations({
    genres: { rock: 0.8, funk: 0.8 },
    goals: {
      playInBand: preference(1, importance),
      songwriting: preference(1, 0.6),
    },
  });
  const low = withBandImportance(0.1);
  const high = withBandImportance(1);
  const bassLead = (results) =>
    recommendationFor(results, 'bass-guitar').score -
    recommendationFor(results, 'acoustic-guitar').score;

  assert.ok(bassLead(high) > bassLead(low));
});

test('missing preferences do not become implicit negative preferences', () => {
  const sparse = calculateRecommendations({});
  const informed = calculateRecommendations(apartmentRockBeginner);

  assert.equal(sparse.length, instruments.length);
  assert.ok(sparse.every((result) => Number.isFinite(result.score)));
  assert.ok(sparse.every((result) => result.constraints.length === 0));
  assert.ok(sparse[0].confidence.score < informed[0].confidence.score);
});

test('a contradictory headphone answer does not reward instruments without headphones', () => {
  const results = calculateRecommendations({
    practical: { headphoneSupport: { desired: 0, importance: 1, required: true } },
  });

  assert.ok(rankingOf(results, 'electric-guitar') < rankingOf(results, 'drums'));
  assert.equal(results[0].confidence.conflicts.length, 1);
});

test('the same inputs always produce the same ordering and scores', () => {
  const first = calculateRecommendations(apartmentRockBeginner);
  const second = calculateRecommendations(apartmentRockBeginner);

  assert.deepEqual(first, second);
});

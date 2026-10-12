import assert from 'node:assert/strict';
import test from 'node:test';

import { instruments } from '../../data/instruments.js';
import { calculateRecommendations } from './calculateRecommendations.js';

const preference = (desired, importance = 1) => ({ desired, importance });
const newInstrumentIds = ['violin', 'saxophone'];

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

const classicalSoloTraveler = {
  genres: { classical: 1 },
  musicalRoles: {
    melodicRole: preference(1),
    soloPotential: preference(1, 0.8),
  },
  practical: {
    startingCost: { maximum: 700, importance: 0.5 },
    portability: preference(1),
    spaceEfficiency: preference(1, 0.8),
  },
  // Willingness to develop technique is not a demand for instant progress.
  learning: {
    earlyProgressSpeed: preference(0.35, 0.5),
    coordinationDemand: preference(0.9, 0.3),
  },
  goals: { performSolo: preference(1) },
};

const jazzEnsembleImproviser = {
  genres: { jazz: 1, blues: 0.9, funk: 0.9 },
  musicalRoles: {
    melodicRole: preference(1),
    ensemblePotential: preference(1),
  },
  practical: {
    startingCost: { maximum: 1200, importance: 0.5 },
    portability: preference(0.7, 0.5),
  },
  // No quiet-practice answer means no preference, not a reward for loudness.
  goals: {
    improvisation: preference(1),
    playInBand: preference(1),
    jamWithOthers: preference(1, 0.8),
  },
};

test('classical, portable solo profile makes violin a leading option', () => {
  const results = calculateRecommendations(classicalSoloTraveler);
  const violin = resultFor(results, 'violin');

  assert.ok(rankOf(results, 'violin') < 3, 'Violin should be among the leading options');
  assert.ok(rankOf(results, 'violin') < rankOf(results, 'electric-guitar'));
  assert.ok(rankOf(results, 'violin') < rankOf(results, 'drums'));
  for (const factor of ['genres.classical', 'practical.portability', 'goals.performSolo']) {
    assert.ok(violin.explanationFactors.some((item) => item.factor === factor && item.impact > 0));
  }
  assert.ok(violin.strengths.length > 0);
  assert.ok(violin.constraints.every((constraint) => !constraint.conflict));
});

test('jazz/blues/funk, melody and ensemble profile makes saxophone competitive', () => {
  const results = calculateRecommendations(jazzEnsembleImproviser);
  const saxophone = resultFor(results, 'saxophone');

  assert.ok(rankOf(results, 'saxophone') < 3, 'Saxophone should be among the leading options');
  assert.ok(rankOf(results, 'saxophone') < rankOf(results, 'acoustic-guitar'));
  assert.ok(rankOf(results, 'saxophone') < rankOf(results, 'violin'));
  for (const factor of ['genres.jazz', 'goals.improvisation', 'musicalRoles.ensemblePotential']) {
    assert.ok(saxophone.explanationFactors.some((item) => item.factor === factor && item.impact > 0));
  }
  assert.ok(saxophone.strengths.length > 0);
});

test('required headphone practice in an apartment penalizes both acoustic newcomers', () => {
  const shared = {
    genres: { classical: 1, jazz: 1 },
    musicalRoles: { melodicRole: preference(1) },
    practical: { startingCost: { maximum: 1200, importance: 0.3 } },
  };
  const unrestricted = calculateRecommendations(shared);
  const quietApartment = calculateRecommendations({
    ...shared,
    practical: {
      ...shared.practical,
      volumeControl: preference(1),
      naturalVolume: preference(0),
      headphoneSupport: { desired: 1, importance: 1, required: true },
    },
    lifestyle: { apartmentSuitability: preference(1) },
  });

  for (const instrumentId of newInstrumentIds) {
    const result = resultFor(quietApartment, instrumentId);
    assert.ok(result.score < resultFor(unrestricted, instrumentId).score);
    assert.ok(result.debug.constraintAdjustment < 0);
    assert.ok(result.constraints.some((item) =>
      item.factor === 'headphoneSupport' && item.conflict && item.severity === 'high'
    ));
    assert.ok(result.constraints.some((item) => item.factor === 'quietPractice' && item.conflict));
    assert.ok(result.tradeoffs.some((item) => item.factor === 'headphoneSupport'));
    for (const compatibleId of ['electric-guitar', 'piano-digital-keyboard', 'bass-guitar']) {
      assert.ok(rankOf(quietApartment, compatibleId) < rankOf(quietApartment, instrumentId));
    }
  }
});

test('metal band with headphones remains a stronger fit for electric guitar', () => {
  const results = calculateRecommendations({
    genres: { metal: 1, rock: 0.8 },
    musicalRoles: {
      melodicRole: preference(1),
      ensemblePotential: preference(1),
    },
    practical: {
      startingCost: { maximum: 700, importance: 0.6 },
      volumeControl: preference(1),
      headphoneSupport: { desired: 1, importance: 1, required: true },
    },
    goals: { playInBand: preference(1) },
  });

  for (const instrumentId of newInstrumentIds) {
    assert.ok(rankOf(results, 'electric-guitar') < rankOf(results, instrumentId));
  }
});

test('singing and chord-based songwriting favors guitar/keyboard over violin/saxophone', () => {
  const results = calculateRecommendations({
    genres: { pop: 1, folkCountry: 0.8 },
    musicalRoles: {
      harmonicRole: preference(1),
      singingAccompaniment: preference(1),
      songwritingUtility: preference(1),
    },
    goals: { accompanyVocals: preference(1), songwriting: preference(1) },
  });

  for (const instrumentId of newInstrumentIds) {
    for (const accompanyingId of ['acoustic-guitar', 'piano-digital-keyboard']) {
      assert.ok(rankOf(results, accompanyingId) < rankOf(results, instrumentId));
    }
  }
});

test('fast, low-friction first notes expose violin learning tradeoffs', () => {
  const results = calculateRecommendations({
    genres: { classical: 1 },
    learning: {
      initialAccessibility: preference(1),
      earlyProgressSpeed: preference(1),
      coordinationDemand: preference(0.3),
    },
    beginnerExperience: {
      lowInitialFrustration: preference(1),
      recognizableMusicAccessibility: preference(1),
    },
  });
  const violin = resultFor(results, 'violin');

  assert.ok(rankOf(results, 'piano-digital-keyboard') < rankOf(results, 'violin'));
  assert.ok(violin.explanationFactors.some((item) =>
    item.factor === 'learning.initialAccessibility' && item.impact < 0
  ));
  assert.ok(violin.tradeoffs.length > 0);
});

test('saxophone starting cost produces a meaningful constraint rather than a cheap default', () => {
  const generous = calculateRecommendations(jazzEnsembleImproviser);
  const constrained = calculateRecommendations({
    ...jazzEnsembleImproviser,
    practical: {
      ...jazzEnsembleImproviser.practical,
      startingCost: { maximum: 199, importance: 1 },
    },
  });
  const saxophone = resultFor(constrained, 'saxophone');

  assert.ok(saxophone.score < resultFor(generous, 'saxophone').score);
  assert.ok(saxophone.constraints.some((item) =>
    item.factor === 'startingCost' && item.conflict && item.severity === 'high'
  ));
  assert.ok(saxophone.tradeoffs.some((item) => item.factor === 'startingCost'));
});

test('catalog expansion does not change original instrument scores or relative order', () => {
  const originalInstruments = instruments.filter((instrument) => !newInstrumentIds.includes(instrument.id));
  const profiles = [classicalSoloTraveler, jazzEnsembleImproviser, {}];

  for (const preferences of profiles) {
    const originalRanking = calculateRecommendations(preferences, originalInstruments);
    const expandedRanking = calculateRecommendations(preferences)
      .filter((item) => !newInstrumentIds.includes(item.instrumentId));
    assert.deepEqual(expandedRanking, originalRanking);
  }
});

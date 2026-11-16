import assert from 'node:assert/strict';
import test from 'node:test';

import { recommendationConfig } from '../../data/recommendationConfig.js';
import { normalizePreferences } from './normalizePreferences.js';

test('normalizes interest, importance, budget, and required headphones separately', () => {
  const normalized = normalizePreferences({
    genres: { rock: 0.8 },
    musicalRoles: { rhythmicRole: { desired: 1, importance: 0.6 } },
    practical: {
      startingCost: { maximum: 300, importance: 0.9 },
      headphoneSupport: { desired: 1, importance: 1, required: true },
    },
  });

  assert.deepEqual(normalized.genres.rock, { desired: 1, importance: 0.8 });
  assert.deepEqual(normalized.musicalRoles.rhythmicRole, { desired: 1, importance: 0.6 });
  assert.deepEqual(normalized.practical.startingCost, { maximum: 300, importance: 0.9 });
  assert.deepEqual(normalized.practical.headphoneSupport, {
    desired: 1,
    importance: 1,
    required: true,
  });
});

test('missing and zero-importance values do not create implicit preferences', () => {
  const normalized = normalizePreferences({
    genres: { rock: 0 },
    practical: { portability: { desired: 1, importance: 0 } },
  });

  assert.deepEqual(normalized.genres, {});
  assert.deepEqual(normalized.practical, {});
  assert.deepEqual(normalizePreferences({}).goals, {});
});

test('an explicit headphone requirement wins over a contradictory desire', () => {
  const normalized = normalizePreferences({
    practical: { headphoneSupport: { desired: 0, importance: 0.1, required: true } },
  });

  assert.equal(normalized.practical.headphoneSupport.desired, 1);
  assert.equal(normalized.practical.headphoneSupport.importance, recommendationConfig.constraints.highImportance);
  assert.equal(normalized.practical.headphoneSupport.conflictingAnswer, true);
});

test('malformed or unknown input fails with a useful error', () => {
  assert.throws(() => normalizePreferences(null), /Preferences must be an object/);
  assert.throws(() => normalizePreferences({ genres: { rock: 1.2 } }), /genres\.rock/);
  assert.throws(() => normalizePreferences({ practical: { startingCost: { maximum: -1 } } }), /startingCost\.maximum/);
  assert.throws(() => normalizePreferences({ practical: { headphoneSupport: { desired: 1, required: 'yes' } } }), /headphoneSupport\.required/);
  assert.throws(() => normalizePreferences({ quizQuestionOne: {} }), /Unknown preference field/);
});

test('refinements normalize separately and cannot introduce core constraints', () => {
  const space = { questionId: 'space', tier: 'supporting', preferences: { practical: { spaceEfficiency: 1 } } };
  const normalized = normalizePreferences({ discoveryClass: 'woodwind', refinements: [space] });
  assert.equal(normalized.discoveryClass, 'woodwind');
  assert.deepEqual(normalized.practical, {});
  assert.deepEqual(normalized.refinements[0].preferences.practical.spaceEfficiency, { desired: 1, importance: 1 });
  assert.throws(() => normalizePreferences({ discoveryClass: 'unknown' }), /supported instrument class/);
  assert.throws(() => normalizePreferences({ refinements: [space, space] }), /unique question ID/);
  assert.throws(() => normalizePreferences({ refinements: [{ ...space, tier: 'core' }] }), /Invalid refinement tier/);
  assert.throws(() => normalizePreferences({ refinements: [{
    ...space, preferences: { practical: { headphoneSupport: true } },
  }] }), /Unknown preference field/);
});

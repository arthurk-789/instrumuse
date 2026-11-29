import assert from 'node:assert/strict';
import test from 'node:test';

import { normalizePreferences } from '../recommendations/normalizePreferences.js';
import { mapQuizAnswersToPreferences, validateQuizAnswers } from './mapQuizAnswersToPreferences.js';
import { questions } from './questions.js';

const completeAnswers = {
  music: ['rockAlternative'],
  role: ['melodiesSolos'],
  instrumentClass: ['notSure'],
  goal: ['playWithOthers'],
  noise: ['veryImportant'],
  budget: ['from200To400'],
  portability: ['somewhatImportant'],
  space: ['noConcern'],
  sound: ['notSure'],
  upkeep: ['noPreference'],
  early: ['notSure'],
  practice: ['notSure'],
};

function withAnswer(questionId, selected) {
  return { ...completeAnswers, [questionId]: selected };
}

test('questions use stable option IDs rather than visible answer strings', () => {
  assert.equal(questions.length, 12);
  assert.deepEqual(questions.map(({ id }) => id), Object.keys(completeAnswers));
  for (const question of questions) {
    assert.ok(question.options.every(({ value, label }) => value && label && value !== label));
    assert.equal(new Set(question.options.map(({ value }) => value)).size, question.options.length);
  }
  assert.equal(validateQuizAnswers(completeAnswers), true);
});

test('every music option maps to the intended genres; Other has no genre signal', () => {
  const cases = {
    rockAlternative: { rock: 1 },
    pop: { pop: 1 },
    metal: { metal: 1 },
    jazzBlues: { jazz: 1, blues: 1 },
    classical: { classical: 1 },
    rnbFunk: { rnb: 1, funk: 1 },
    folkCountry: { folkCountry: 1 },
    electronic: { electronic: 1 },
    other: {},
  };
  for (const [answer, expected] of Object.entries(cases)) {
    assert.deepEqual(mapQuizAnswersToPreferences(withAnswer('music', [answer])).genres, expected);
  }
  assert.deepEqual(
    mapQuizAnswersToPreferences(withAnswer('music', ['rockAlternative', 'jazzBlues', 'other'])).genres,
    { rock: 1, jazz: 1, blues: 1 },
  );
});

test('every musical role option maps to role attributes', () => {
  const cases = {
    melodiesSolos: { melodicRole: { desired: 1, importance: 1 } },
    chordsAccompaniment: { harmonicRole: { desired: 1, importance: 1 } },
    rhythmGroove: { rhythmicRole: { desired: 1, importance: 1 } },
    bassLine: { bassRole: { desired: 1, importance: 1 } },
    singerSupport: { singingAccompaniment: { desired: 1, importance: 1 } },
    toneTexture: {},
    mixedRoles: {
      melodicRole: { desired: 1, importance: 0.6 },
      harmonicRole: { desired: 1, importance: 0.6 },
      rhythmicRole: { desired: 1, importance: 0.6 },
    },
  };
  for (const [answer, expected] of Object.entries(cases)) {
    assert.deepEqual(mapQuizAnswersToPreferences(withAnswer('role', [answer])).musicalRoles, expected);
  }
});

test('noise priorities express desire and importance without inferring housing or headphones', () => {
  const very = mapQuizAnswersToPreferences(withAnswer('noise', ['veryImportant']));
  assert.deepEqual(very.practical.volumeControl, { desired: 1, importance: 1 });
  assert.deepEqual(very.practical.naturalVolume, { desired: 0, importance: 0.8 });

  const somewhat = mapQuizAnswersToPreferences(withAnswer('noise', ['somewhatImportant']));
  assert.deepEqual(somewhat.practical.volumeControl, { desired: 1, importance: 0.5 });
  assert.deepEqual(somewhat.practical.naturalVolume, { desired: 0, importance: 0.4 });

  const none = mapQuizAnswersToPreferences(withAnswer('noise', ['notImportant']));
  assert.equal(Object.hasOwn(none.practical, 'volumeControl'), false);
  assert.equal(Object.hasOwn(none.practical, 'naturalVolume'), false);
  for (const preferences of [very, somewhat, none]) {
    assert.equal(Object.hasOwn(preferences.practical, 'headphoneSupport'), false);
    assert.equal(Object.hasOwn(preferences, 'lifestyle'), false);
  }
  const required = mapQuizAnswersToPreferences(withAnswer('noise', ['headphonesRequired']));
  assert.deepEqual(required.practical.headphoneSupport, { desired: 1, importance: 1, required: true });
});

test('all budgets yield usable USD ceilings for the engine', () => {
  const cases = { under200: 199, from200To400: 400, from400To700: 700, over700: 900 };
  for (const [answer, maximum] of Object.entries(cases)) {
    assert.deepEqual(
      mapQuizAnswersToPreferences(withAnswer('budget', [answer])).practical.startingCost,
      { maximum, importance: 1 },
    );
  }
});

test('portability priorities are affirmative or omitted, never negative desire', () => {
  const cases = {
    veryImportant: { desired: 1, importance: 1 },
    somewhatImportant: { desired: 1, importance: 0.5 },
  };
  for (const [answer, expected] of Object.entries(cases)) {
    assert.deepEqual(mapQuizAnswersToPreferences(withAnswer('portability', [answer])).practical.portability, expected);
  }
  assert.equal(
    Object.hasOwn(mapQuizAnswersToPreferences(withAnswer('portability', ['notImportant'])).practical, 'portability'),
    false,
  );
});

test('every goal option maps to a domain goal, including vocal accompaniment', () => {
  const cases = {
    playForMyself: 'playSongs',
    playWithOthers: 'playInBand',
    writeMusic: 'songwriting',
    performSolo: 'performSolo',
    singWhilePlaying: 'accompanyVocals',
    casualHobby: 'casualHobby',
  };
  for (const [answer, key] of Object.entries(cases)) {
    assert.deepEqual(
      mapQuizAnswersToPreferences(withAnswer('goal', [answer])).goals,
      { [key]: { desired: 1, importance: 1 } },
    );
  }
  assert.deepEqual(
    Object.keys(mapQuizAnswersToPreferences(withAnswer('goal', ['writeMusic', 'singWhilePlaying'])).goals),
    ['songwriting', 'accompanyVocals'],
  );
  assert.deepEqual(mapQuizAnswersToPreferences(withAnswer('goal', ['improvise'])).goals, {
    improvisation: { desired: 1, importance: 1 }, jamWithOthers: { desired: 1, importance: 0.8 },
  });
});

test('the unsure option omits the class preference while the breath option survives normalization', () => {
  const neutral = mapQuizAnswersToPreferences(withAnswer('instrumentClass', ['notSure']));
  assert.equal(Object.hasOwn(neutral, 'discoveryClass'), false);
  assert.equal(normalizePreferences(neutral).discoveryClass, null);

  const breath = mapQuizAnswersToPreferences(withAnswer('instrumentClass', ['breath']));
  assert.equal(normalizePreferences(breath).discoveryClass, 'breath');
});

test('mapped preferences are accepted by the recommendation normalization contract', () => {
  const mapped = mapQuizAnswersToPreferences({
    ...completeAnswers,
    music: ['rockAlternative', 'metal'],
    role: ['rhythmGroove'],
    noise: ['veryImportant'],
    budget: ['under200'],
    portability: ['notImportant'],
    goal: ['playWithOthers', 'casualHobby'],
  });
  const normalized = normalizePreferences(mapped);
  assert.deepEqual(normalized.genres.rock, { desired: 1, importance: 1 });
  assert.deepEqual(normalized.practical.startingCost, { maximum: 199, importance: 1 });
  assert.deepEqual(normalized.practical, {
    volumeControl: { desired: 1, importance: 1 },
    naturalVolume: { desired: 0, importance: 0.8 },
    startingCost: { maximum: 199, importance: 1 },
  });
});

test('incomplete, unknown, and malformed quiz answers fail before mapping', () => {
  assert.throws(() => validateQuizAnswers(null), /must be an object/);
  const missingGoal = { ...completeAnswers };
  delete missingGoal.goal;
  assert.throws(() => validateQuizAnswers(missingGoal), /goal/);
  assert.throws(() => validateQuizAnswers({ ...completeAnswers, music: [] }), /music/);
  assert.throws(() => validateQuizAnswers({ ...completeAnswers, role: ['melodiesSolos', 'rhythmGroove'] }), /one answer for role/);
  assert.throws(() => validateQuizAnswers({ ...completeAnswers, goal: ['writeMusic', 'writeMusic'] }), /Duplicate answer for goal/);
  assert.throws(() => validateQuizAnswers({ ...completeAnswers, budget: ['cheap'] }), /Unknown answer for budget/);
  assert.throws(() => validateQuizAnswers({ ...completeAnswers, extra: ['yes'] }), /Unknown quiz question/);
  assert.throws(() => mapQuizAnswersToPreferences({ ...completeAnswers, noise: undefined }), /noise/);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { mapQuizAnswersToPreferences } from '../quiz/mapQuizAnswersToPreferences.js';
import { questions } from '../quiz/questions.js';
import { calculateRecommendations } from '../recommendations/calculateRecommendations.js';
import { createGetStartedState, loadDiscoveryJourney, saveDiscoveryJourney } from './discoveryJourneySession.js';
import { getGettingStartedContent } from './getGettingStartedContent.js';

const storageKey = 'instrumuse.discoveryJourney';
const allAnswers = Object.fromEntries(questions.map(({ id, options }) => [id, [options[0].value]]));

function createStorage() {
  const items = new Map();
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
    removeItem: (key) => items.delete(key),
  };
}

function snapshot(overrides = {}) {
  return {
    quizAnswers: {},
    quizStep: 0,
    hasResults: false,
    candidateInstrumentId: null,
    selectedInstrumentId: null,
    getStarted: createGetStartedState(),
    ...overrides,
  };
}

test('a reload restores the current question and its selection before Continue is clicked', () => {
  const storage = createStorage();
  const quizAnswers = { music: ['pop', 'classical'], role: allAnswers.role };
  saveDiscoveryJourney(snapshot({ quizAnswers, quizStep: 1 }), storage);

  const restored = loadDiscoveryJourney(storage);
  assert.equal(restored.quizStep, 1);
  assert.deepEqual(restored.quizAnswers, quizAnswers);
  assert.deepEqual(restored.recommendations, []);

  // Going back and deselecting a multi-select answer keeps later answers.
  const editedAnswers = { ...quizAnswers, music: [] };
  saveDiscoveryJourney(snapshot({ quizAnswers: editedAnswers }), storage);
  assert.deepEqual(loadDiscoveryJourney(storage).quizAnswers, editedAnswers);
});

test('answering the final question, finishing, and viewing results remain separate states', () => {
  const storage = createStorage();
  const quiz = snapshot({ quizAnswers: allAnswers, quizStep: questions.length - 1 });
  saveDiscoveryJourney(quiz, storage);
  assert.equal(loadDiscoveryJourney(storage).quizStep, questions.length - 1);

  saveDiscoveryJourney({ ...quiz, quizStep: questions.length }, storage);
  const finished = loadDiscoveryJourney(storage);
  assert.equal(finished.quizStep, questions.length);
  assert.deepEqual(finished.recommendations, []);

  saveDiscoveryJourney({ ...quiz, quizStep: questions.length, hasResults: true }, storage);
  const results = loadDiscoveryJourney(storage);
  const preferences = mapQuizAnswersToPreferences(allAnswers);
  assert.deepEqual(results.preferences, preferences);
  assert.deepEqual(results.recommendations, calculateRecommendations(preferences));

  saveDiscoveryJourney({ ...quiz, quizStep: 2, hasResults: true }, storage);
  const reviewing = loadDiscoveryJourney(storage);
  assert.equal(reviewing.quizStep, 2);
  assert.deepEqual(reviewing.recommendations, results.recommendations);
});

test('the current candidate, confirmed instrument, and Get Started checks survive a reload', () => {
  const storage = createStorage();
  const content = getGettingStartedContent('drums', 'electronic');
  const getStarted = {
    instrumentId: 'drums',
    step: 4,
    setupId: 'electronic',
    checkedEquipment: [content.equipment.essential[0].id],
    checkedReadiness: [content.readinessChecklist[0].id],
    completed: true,
  };
  const journey = snapshot({
    quizAnswers: allAnswers,
    quizStep: questions.length,
    hasResults: true,
    candidateInstrumentId: 'violin',
    selectedInstrumentId: 'drums',
    getStarted,
  });
  saveDiscoveryJourney(journey, storage);

  const restored = loadDiscoveryJourney(storage);
  assert.equal(restored.candidateInstrumentId, 'violin');
  assert.equal(restored.selectedInstrumentId, 'drums');
  // Completion is allowed with unchecked items through the existing Continue Anyway action.
  assert.deepEqual(restored.getStarted, getStarted);

  saveDiscoveryJourney(snapshot(), storage);
  assert.equal(storage.getItem(storageKey), null);
  assert.equal(loadDiscoveryJourney(storage), null);
});

test('missing, invalid, outdated, or inaccessible sessions fall back safely', () => {
  const storage = createStorage();
  assert.equal(loadDiscoveryJourney(storage), null);

  storage.setItem(storageKey, '{');
  assert.equal(loadDiscoveryJourney(storage), null);
  storage.setItem(storageKey, JSON.stringify({ ...snapshot({ quizAnswers: allAnswers }), version: 0 }));
  assert.equal(loadDiscoveryJourney(storage), null);
  saveDiscoveryJourney(snapshot({ quizAnswers: { music: ['retired-option'] } }), storage);
  assert.equal(loadDiscoveryJourney(storage), null);

  const blocked = {
    getItem() { throw new Error('Storage is blocked'); },
    setItem() { throw new Error('Storage is blocked'); },
    removeItem() { throw new Error('Storage is blocked'); },
  };
  assert.equal(loadDiscoveryJourney(blocked), null);
  assert.doesNotThrow(() => saveDiscoveryJourney(snapshot({ quizAnswers: allAnswers }), blocked));
  assert.doesNotThrow(() => saveDiscoveryJourney(snapshot(), blocked));
});

test('inconsistent journey details do not unlock routes or discard valid quiz answers', () => {
  const storage = createStorage();
  saveDiscoveryJourney(snapshot({ quizAnswers: { music: ['pop'] }, quizStep: questions.length, hasResults: true }), storage);
  const incomplete = loadDiscoveryJourney(storage);
  assert.equal(incomplete.quizStep, 1);
  assert.deepEqual(incomplete.quizAnswers, { music: ['pop'] });
  assert.deepEqual(incomplete.recommendations, []);

  const journey = snapshot({ quizAnswers: allAnswers, quizStep: questions.length, hasResults: true });
  saveDiscoveryJourney({ ...journey, selectedInstrumentId: 'unavailable', candidateInstrumentId: 'unavailable' }, storage);
  const unknownInstrument = loadDiscoveryJourney(storage);
  assert.equal(unknownInstrument.selectedInstrumentId, null);
  assert.equal(unknownInstrument.candidateInstrumentId, null);
  assert.ok(unknownInstrument.recommendations.length > 0);

  saveDiscoveryJourney({
    ...journey,
    selectedInstrumentId: 'drums',
    getStarted: { ...createGetStartedState('drums'), setupId: 'retired-kit', completed: true },
  }, storage);
  const outdatedSetup = loadDiscoveryJourney(storage);
  assert.equal(outdatedSetup.selectedInstrumentId, 'drums');
  assert.deepEqual(outdatedSetup.getStarted, createGetStartedState('drums'));
});

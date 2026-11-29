import { mapQuizAnswersToPreferences, validateQuizAnswers } from '../quiz/mapQuizAnswersToPreferences.js';
import { questions } from '../quiz/questions.js';
import { calculateRecommendations } from '../recommendations/calculateRecommendations.js';
import { getGettingStartedContent } from './getGettingStartedContent.js';

const storageKey = 'instrumuse.discoveryJourney';
// Bump when the snapshot format or the meaning of saved answers and steps changes.
const storageVersion = 1;

export function createGetStartedState(instrumentId = null) {
  return {
    instrumentId,
    step: 0,
    setupId: null,
    checkedEquipment: [],
    checkedReadiness: [],
    completed: false,
  };
}

function restoreGetStarted(saved, instrumentId) {
  const initial = createGetStartedState(instrumentId);
  if (!instrumentId || saved?.instrumentId !== instrumentId) return initial;

  const { step, setupId, checkedEquipment, checkedReadiness, completed } = saved;
  if (!Number.isInteger(step) || step < 0 || (setupId !== null && typeof setupId !== 'string')
    || !Array.isArray(checkedEquipment) || !Array.isArray(checkedReadiness) || typeof completed !== 'boolean') {
    return initial;
  }

  const content = getGettingStartedContent(instrumentId, setupId);
  if (!content || (setupId !== null && content.setupId !== setupId)) return initial;

  const equipmentIds = new Set(Object.values(content.equipment).flat().map(({ id }) => id));
  const readinessIds = new Set(content.readinessChecklist.map(({ id }) => id));
  const equipment = [...new Set(checkedEquipment.filter((id) => equipmentIds.has(id)))];
  const readiness = [...new Set(checkedReadiness.filter((id) => readinessIds.has(id)))];
  return {
    instrumentId,
    step,
    setupId,
    checkedEquipment: equipment,
    checkedReadiness: readiness,
    completed: completed && equipment.length === checkedEquipment.length && readiness.length === checkedReadiness.length,
  };
}

export function loadDiscoveryJourney(storage) {
  try {
    const saved = JSON.parse((storage ?? globalThis.sessionStorage).getItem(storageKey));
    if (saved?.version !== storageVersion || !Number.isInteger(saved.quizStep)
      || saved.quizStep < 0 || saved.quizStep > questions.length) return null;

    const { quizAnswers } = saved;
    validateQuizAnswers(quizAnswers, { allowIncomplete: true });
    const firstUnanswered = questions.findIndex(({ id }) => !quizAnswers[id]?.length);
    const allAnswered = firstUnanswered === -1;
    const quizStep = allAnswered ? saved.quizStep : Math.min(saved.quizStep, firstUnanswered);

    // All answers can be present before results are requested, or while reviewing earlier questions.
    const preferences = saved.hasResults === true && allAnswered ? mapQuizAnswersToPreferences(quizAnswers) : null;
    const recommendations = preferences ? calculateRecommendations(preferences) : [];
    const isRecommended = (id) => recommendations.some(({ instrumentId }) => instrumentId === id);
    const candidateInstrumentId = isRecommended(saved.candidateInstrumentId) ? saved.candidateInstrumentId : null;
    const selectedInstrumentId = isRecommended(saved.selectedInstrumentId) ? saved.selectedInstrumentId : null;

    return {
      quizAnswers,
      quizStep,
      preferences,
      recommendations,
      candidateInstrumentId,
      selectedInstrumentId,
      getStarted: restoreGetStarted(saved.getStarted, selectedInstrumentId),
    };
  } catch {
    // Continue with a fresh in-memory journey if storage is unavailable or invalid.
    return null;
  }
}

export function saveDiscoveryJourney(snapshot, storage) {
  try {
    const session = storage ?? globalThis.sessionStorage;
    if (Object.values(snapshot.quizAnswers).some((answers) => answers.length > 0)) {
      session.setItem(storageKey, JSON.stringify({ ...snapshot, version: storageVersion }));
    } else {
      session.removeItem(storageKey);
    }
  } catch {
    // Storage can be blocked or full. The active journey still works in memory.
  }
}

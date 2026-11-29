import { useCallback, useLayoutEffect, useState } from 'react';
import { DiscoveryJourneyContext } from './DiscoveryJourneyContext.js';
import { instruments } from '../../data/instruments.js';
import { createGetStartedState, loadDiscoveryJourney, saveDiscoveryJourney } from './discoveryJourneySession.js';

function DiscoveryJourneyProvider({ children }) {
  // Restore before route guards render or the first storage write runs.
  const [restored] = useState(loadDiscoveryJourney);
  const [quizAnswers, setQuizAnswers] = useState(restored?.quizAnswers ?? {});
  const [quizStep, setQuizStep] = useState(restored?.quizStep ?? 0);
  const [preferences, setPreferences] = useState(restored?.preferences ?? null);
  const [recommendations, setRecommendations] = useState(restored?.recommendations ?? []);
  const [candidateInstrumentId, setCandidateInstrumentId] = useState(restored?.candidateInstrumentId ?? null);
  const [selectedInstrumentId, setSelectedInstrumentId] = useState(restored?.selectedInstrumentId ?? null);
  // Temporary preparation state only: checkboxes do not verify equipment ownership.
  const [getStarted, setGetStarted] = useState(restored?.getStarted ?? createGetStartedState());
  const hasResults = recommendations.length > 0;

  useLayoutEffect(() => {
    saveDiscoveryJourney({ quizAnswers, quizStep, hasResults, candidateInstrumentId, selectedInstrumentId, getStarted });
  }, [quizAnswers, quizStep, hasResults, candidateInstrumentId, selectedInstrumentId, getStarted]);

  const updateGetStarted = useCallback((update) => {
    setGetStarted((previous) => ({
      ...previous,
      ...(typeof update === 'function' ? update(previous) : update),
    }));
  }, []);

  const completeGetStarted = useCallback(() => {
    const hasConfirmedInstrument = instruments.some((instrument) => instrument.id === selectedInstrumentId)
      && recommendations.some((match) => match.instrumentId === selectedInstrumentId);
    if (!hasConfirmedInstrument || getStarted.instrumentId !== selectedInstrumentId) {
      throw new Error('Choose an available instrument before completing preparation.');
    }
    // Readiness is self-reported and does not mark lessons complete.
    setGetStarted((previous) => ({ ...previous, completed: true }));
  }, [getStarted.instrumentId, recommendations, selectedInstrumentId]);

  function updateQuizAnswers(update) {
    setQuizAnswers((previous) => typeof update === 'function' ? update(previous) : update);
    // An edited answer makes earlier rankings and any subsequent choice stale.
    setPreferences(null);
    setRecommendations([]);
    setCandidateInstrumentId(null);
    setSelectedInstrumentId(null);
    setGetStarted(createGetStartedState());
  }

  function completeDiscovery(nextPreferences, nextRecommendations) {
    if (!nextPreferences || typeof nextPreferences !== 'object') {
      throw new Error('Discovery preferences are missing.');
    }
    if (!Array.isArray(nextRecommendations) || nextRecommendations.length === 0
      || nextRecommendations.some((item) => !item || typeof item.instrumentId !== 'string'
        || typeof item.instrumentName !== 'string'
        || !Number.isFinite(item.score) || item.score < 0 || item.score > 1
        || !Array.isArray(item.strengths) || !Array.isArray(item.tradeoffs)
        || !Array.isArray(item.constraints) || !Array.isArray(item.explanationFactors)
        || !item.categoryScores || typeof item.categoryScores !== 'object')
      || new Set(nextRecommendations.map((item) => item.instrumentId)).size !== nextRecommendations.length) {
      throw new Error('The recommendation engine returned incomplete results.');
    }
    setPreferences(nextPreferences);
    setRecommendations(nextRecommendations);
    setCandidateInstrumentId(null);
    setSelectedInstrumentId(null);
    setGetStarted(createGetStartedState());
  }

  const exploreInstrument = useCallback((instrumentId) => {
    if (!recommendations.some((item) => item.instrumentId === instrumentId)) {
      throw new Error('Explore an instrument from the current recommendations.');
    }
    // Exploring another candidate never replaces an already confirmed choice.
    setCandidateInstrumentId(instrumentId);
  }, [recommendations]);

  function selectInstrument(instrumentId) {
    if (!recommendations.some((item) => item.instrumentId === instrumentId)) {
      throw new Error('Choose an instrument from the current recommendations.');
    }
    setCandidateInstrumentId(instrumentId);
    setSelectedInstrumentId(instrumentId);
    if (instrumentId !== selectedInstrumentId) {
      setGetStarted(createGetStartedState(instrumentId));
    }
  }

  function clearCandidateInstrument() {
    // Back/Change Instrument preserves the quiz, rankings, and confirmed choice.
    setCandidateInstrumentId(null);
  }

  return (
    <DiscoveryJourneyContext.Provider value={{
      quizAnswers,
      quizStep,
      setQuizStep,
      preferences,
      recommendations,
      candidateInstrumentId,
      selectedInstrumentId,
      getStarted,
      updateGetStarted,
      completeGetStarted,
      updateQuizAnswers,
      completeDiscovery,
      exploreInstrument,
      selectInstrument,
      clearCandidateInstrument,
    }}>
      {children}
    </DiscoveryJourneyContext.Provider>
  );
}

export default DiscoveryJourneyProvider;

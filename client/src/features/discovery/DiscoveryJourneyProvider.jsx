import { useCallback, useState } from 'react';
import { DiscoveryJourneyContext } from './DiscoveryJourneyContext.js';

function DiscoveryJourneyProvider({ children }) {
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizStep, setQuizStep] = useState(0);
  const [preferences, setPreferences] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [candidateInstrumentId, setCandidateInstrumentId] = useState(null);
  const [selectedInstrumentId, setSelectedInstrumentId] = useState(null);

  function updateQuizAnswers(update) {
    setQuizAnswers((previous) => typeof update === 'function' ? update(previous) : update);
    // An edited answer makes earlier rankings and any subsequent choice stale.
    setPreferences(null);
    setRecommendations([]);
    setCandidateInstrumentId(null);
    setSelectedInstrumentId(null);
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
  }

  function clearCandidateInstrument() {
    // Back/Change Instrument preserves the quiz, rankings, and confirmed choice.
    setCandidateInstrumentId(null);
  }

  function resetDiscovery() {
    setQuizAnswers({});
    setQuizStep(0);
    setPreferences(null);
    setRecommendations([]);
    setCandidateInstrumentId(null);
    setSelectedInstrumentId(null);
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
      updateQuizAnswers,
      completeDiscovery,
      exploreInstrument,
      selectInstrument,
      clearCandidateInstrument,
      resetDiscovery,
    }}>
      {children}
    </DiscoveryJourneyContext.Provider>
  );
}

export default DiscoveryJourneyProvider;

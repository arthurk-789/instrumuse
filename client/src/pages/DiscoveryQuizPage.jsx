import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import ArrowIcon from '../components/ArrowIcon';
import ProductLayout from '../components/ProductLayout';
import QuizOption from '../components/QuizOption';
import QuizProgress from '../components/QuizProgress';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';
import { questions } from '../features/quiz/questions.js';
import { mapQuizAnswersToPreferences } from '../features/quiz/mapQuizAnswersToPreferences.js';
import { calculateRecommendations } from '../features/recommendations/calculateRecommendations.js';

function DiscoveryQuizPage() {
  const navigate = useNavigate();
  const { quizAnswers: answers, quizStep: step, setQuizStep: setStep, updateQuizAnswers, completeDiscovery, recommendations } = useDiscoveryJourney();
  const [error, setError] = useState('');
  const headingRef = useRef(null);
  const cardRef = useRef(null);
  const restartDialogRef = useRef(null);
  const previousScreenRef = useRef(step);

  const complete = step === questions.length;
  const question = complete ? null : questions[step];
  const selectedAnswers = question ? (answers[question.id] ?? []) : [];
  const hasProgress = Object.values(answers).some((selected) => selected.length > 0);

  useLayoutEffect(() => {
    if (previousScreenRef.current === step) return;
    previousScreenRef.current = step;
    cardRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  function selectAnswer(value) {
    updateQuizAnswers((previous) => {
      const selected = previous[question.id] ?? [];
      const next = question.multiple
        ? selected.includes(value) ? selected.filter((answer) => answer !== value) : [...selected, value]
        : [value];
      return { ...previous, [question.id]: next };
    });
    setError('');
  }

  function goForward(event) {
    event.preventDefault();
    if (selectedAnswers.length > 0) setStep((current) => current + 1);
    setError('');
  }

  function goBack() {
    setStep((current) => Math.max(0, current - 1));
    setError('');
  }

  function openRestartDialog(event) {
    event.currentTarget.focus({ preventScroll: true });
    restartDialogRef.current?.showModal();
  }

  function restartQuiz() {
    restartDialogRef.current?.close();
    updateQuizAnswers({});
    setStep(0);
    setError('');
    if (step === 0) {
      cardRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      headingRef.current?.focus({ preventScroll: true });
    }
  }

  function showMatches() {
    try {
      const preferences = mapQuizAnswersToPreferences(answers);
      const nextRecommendations = calculateRecommendations(preferences);
      completeDiscovery(preferences, nextRecommendations);
      navigate('/results');
    } catch (cause) {
      if (import.meta.env.DEV) console.error('Could not complete discovery:', cause);
      setError('We couldn’t prepare your matches. Please review your answers and try again.');
    }
  }

  return (
    <ProductLayout
      quizPage
      currentStage="discover"
      availableStages={recommendations.length > 0 ? ['choose'] : []}
      onStageSelect={(stage) => { if (stage === 'choose') navigate('/results'); }}
      headerActions={<Link className="product-header__exit" to="/">Exit quiz</Link>}
    >
      <main className="quiz-page__main quiz-page__main--discovery" aria-labelledby="discovery-title">
        <QuizProgress current={Math.min(step + 1, questions.length)} completed={step} total={questions.length} complete={complete} />
        <header className="quiz-page__intro">
          <h1 id="discovery-title">Find your starting point.</h1>
          <p>A few thoughtful questions can help narrow down the instruments that may fit your music and your life.</p>
        </header>

        {!complete && (
          <form className="quiz-card" ref={cardRef} onSubmit={goForward}>
            <div className="quiz-card__body" key={question.id}>
              <span className="quiz-card__eyebrow">Instrument discovery</span>
              <h2 id="quiz-question-title" ref={headingRef} tabIndex={-1}>{question.title}</h2>
              <p className="quiz-card__helper" id="quiz-question-helper">{question.helper}</p>
              <fieldset className="quiz-options" aria-labelledby="quiz-question-title" aria-describedby="quiz-question-helper">
                <legend className="sr-only">{question.multiple ? 'Choose all that apply' : 'Choose one answer'}</legend>
                {question.options.map((option) => (
                  <QuizOption
                    key={option.value}
                    questionId={question.id}
                    value={option.value}
                    label={option.label}
                    description={option.description}
                    multiple={question.multiple}
                    selected={selectedAnswers.includes(option.value)}
                    onSelect={selectAnswer}
                  />
                ))}
              </fieldset>
            </div>
            <div className="quiz-card__footer">
              <button className="quiz-card__back" type="button" onClick={goBack} disabled={step === 0}>← Previous</button>
              <span className="quiz-card__selection-hint">{question.multiple ? 'Select one or more' : 'Select one answer'}</span>
              <button className="button button--primary quiz-card__continue" type="submit" disabled={selectedAnswers.length === 0}>
                {step === questions.length - 1 ? 'Finish quiz' : 'Continue'} <ArrowIcon />
              </button>
            </div>
          </form>
        )}

        {complete && (
          <section className="quiz-card quiz-finish" ref={cardRef} aria-labelledby="quiz-finish-title">
            <div className="quiz-card__body quiz-finish__body">
              <div className="quiz-finish__symbol" aria-hidden="true">♫</div>
              <span className="quiz-card__eyebrow">DISCOVERY COMPLETE</span>
              <h2 id="quiz-finish-title" ref={headingRef} tabIndex={-1}>You're ready to see your matches.</h2>
              <p>You’ve shared what matters to you. The next step is finding instruments that fit.</p>
              {error && <p className="quiz-finish__error" role="alert">{error}</p>}
            </div>
            <div className="quiz-card__footer quiz-finish__actions">
              <button className="button button--primary" type="button" onClick={showMatches}>See My Matches <ArrowIcon /></button>
              <button className="quiz-card__back" type="button" onClick={goBack}>← Previous question</button>
            </div>
          </section>
        )}
        {hasProgress && (
          <>
            <button className="button quiz-restart" type="button" aria-haspopup="dialog" onClick={openRestartDialog}>Start over</button>
            <dialog
              className="quiz-restart-dialog"
              ref={restartDialogRef}
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="quiz-restart-title"
              aria-describedby="quiz-restart-description"
            >
              <h2 id="quiz-restart-title">Start the quiz over?</h2>
              <p id="quiz-restart-description">Your answers, matches, and preparation progress will be cleared. You’ll return to question 1. This can’t be undone.</p>
              <div className="quiz-restart-dialog__actions">
                <button className="button button--secondary" type="button" onClick={() => restartDialogRef.current?.close()}>Cancel</button>
                <button className="button quiz-restart-dialog__confirm" type="button" onClick={restartQuiz}>Start over</button>
              </div>
            </dialog>
          </>
        )}
      </main>
    </ProductLayout>
  );
}

export default DiscoveryQuizPage;

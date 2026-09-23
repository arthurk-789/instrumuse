import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import ArrowIcon from '../components/ArrowIcon';
import ProductLayout from '../components/ProductLayout';
import QuizOption from '../components/QuizOption';
import QuizProgress from '../components/QuizProgress';
import SectionLabel from '../components/SectionLabel';

const questions = [
  {
    id: 'music',
    title: 'What kind of music are you most interested in playing?',
    helper: 'Choose all the styles that sound like you.',
    multiple: true,
    options: ['Rock / Alternative', 'Pop', 'Metal', 'Jazz / Blues', 'Classical', 'R&B / Funk', 'Other'],
  },
  {
    id: 'role',
    title: 'What sounds most appealing to you?',
    helper: 'Choose the role you would enjoy most right now.',
    multiple: false,
    options: ['Playing melodies and solos', 'Playing chords and accompanying songs', 'Creating rhythm and groove', 'A mix of several roles'],
  },
  {
    id: 'noise',
    title: 'How important is keeping noise low?',
    helper: 'Think about where you are likely to practice.',
    multiple: false,
    options: ['Very important', 'Somewhat important', 'Not important'],
  },
  {
    id: 'budget',
    title: 'What is your approximate starting budget?',
    helper: 'A rough range is enough for now.',
    multiple: false,
    options: ['Under $200', '$200–$400', '$400–$700', '$700+'],
  },
  {
    id: 'portability',
    title: 'How important is portability?',
    helper: 'Consider whether you want to bring your instrument along.',
    multiple: false,
    options: ['Very important', 'Somewhat important', 'Not important'],
  },
  {
    id: 'goal',
    title: 'What best describes your goal?',
    helper: 'Choose all that feel right to you.',
    multiple: true,
    options: ['Play songs for myself', 'Play with other musicians', 'Write music', 'Perform', 'Learn casually as a hobby'],
  },
];

function DiscoveryQuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [matchesRequested, setMatchesRequested] = useState(false);
  const headingRef = useRef(null);
  const previousScreenRef = useRef({ step, matchesRequested });

  const complete = step === questions.length;
  const question = complete ? null : questions[step];
  const selectedAnswers = question ? (answers[question.id] ?? []) : [];

  useEffect(() => {
    const previousScreen = previousScreenRef.current;
    if (previousScreen.step === step && previousScreen.matchesRequested === matchesRequested) return;
    previousScreenRef.current = { step, matchesRequested };
    headingRef.current?.focus();
  }, [step, matchesRequested]);

  function selectAnswer(value) {
    setAnswers((previous) => {
      const selected = previous[question.id] ?? [];
      const next = question.multiple
        ? selected.includes(value) ? selected.filter((answer) => answer !== value) : [...selected, value]
        : [value];
      return { ...previous, [question.id]: next };
    });
  }

  function goForward(event) {
    event.preventDefault();
    if (selectedAnswers.length > 0) setStep((current) => current + 1);
  }

  function goBack() {
    if (matchesRequested) {
      setMatchesRequested(false);
    } else {
      setStep((current) => Math.max(0, current - 1));
    }
  }

  return (
    <ProductLayout
      currentStage={matchesRequested ? 'choose' : 'discover'}
      completedStages={complete ? ['discover'] : []}
      availableStages={complete ? ['choose'] : []}
      onStageSelect={(stage) => setMatchesRequested(stage === 'choose')}
      headerActions={<Link className="product-header__exit" to="/">Exit quiz <span aria-hidden="true">↗</span></Link>}
    >
      <main className="quiz-page__main">
        <div className="quiz-page__intro">
          <SectionLabel pulse>Instrument discovery</SectionLabel>
          <h1>Find your starting point.</h1>
          <p>A few thoughtful questions can help narrow down the instruments that may fit your music and your life.</p>
        </div>

        <QuizProgress current={Math.min(step + 1, questions.length)} completed={step} total={questions.length} complete={complete} />

        {!complete && (
          <form className="quiz-card" onSubmit={goForward} key={question.id}>
            <div className="quiz-card__body">
              <span className="quiz-card__eyebrow">YOUR DISCOVERY / {String(step + 1).padStart(2, '0')}</span>
              <h2 id="quiz-question-title" ref={headingRef} tabIndex={-1}>{question.title}</h2>
              <p className="quiz-card__helper" id="quiz-question-helper">{question.helper}</p>
              <fieldset className="quiz-options" aria-labelledby="quiz-question-title" aria-describedby="quiz-question-helper">
                <legend className="sr-only">{question.multiple ? 'Choose all that apply' : 'Choose one answer'}</legend>
                {question.options.map((option) => (
                  <QuizOption
                    key={option}
                    questionId={question.id}
                    value={option}
                    label={option}
                    multiple={question.multiple}
                    selected={selectedAnswers.includes(option)}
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

        {complete && !matchesRequested && (
          <section className="quiz-card quiz-finish" aria-labelledby="quiz-finish-title">
            <div className="quiz-finish__symbol" aria-hidden="true">♫</div>
            <span className="quiz-card__eyebrow">DISCOVERY COMPLETE</span>
            <h2 id="quiz-finish-title" ref={headingRef} tabIndex={-1}>You're ready to see your matches.</h2>
            <p>You’ve shared what matters to you. The next step is finding instruments that fit.</p>
            <div className="quiz-finish__actions">
              <button className="button button--primary" type="button" onClick={() => setMatchesRequested(true)}>See My Matches <ArrowIcon /></button>
              <button className="quiz-card__back" type="button" onClick={goBack}>← Previous question</button>
            </div>
          </section>
        )}

        {complete && matchesRequested && (
          <section className="quiz-card quiz-finish" aria-labelledby="quiz-results-title">
            <div className="quiz-finish__symbol" aria-hidden="true">♫</div>
            <span className="quiz-card__eyebrow">WHAT COMES NEXT</span>
            <h2 id="quiz-results-title" ref={headingRef} tabIndex={-1}>Your matches are coming soon.</h2>
            <p>Instrument recommendations aren’t available yet. You can return to your discovery without starting over.</p>
            <div className="quiz-finish__actions">
              <button className="button button--primary" type="button" onClick={() => setMatchesRequested(false)}>Back to discovery <ArrowIcon /></button>
            </div>
          </section>
        )}
      </main>
    </ProductLayout>
  );
}

export default DiscoveryQuizPage;

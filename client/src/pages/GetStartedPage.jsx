import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import ArrowIcon from '../components/ArrowIcon';
import ProductLayout from '../components/ProductLayout';
import SectionLabel from '../components/SectionLabel';
import PreparationChecklist from '../components/get-started/PreparationChecklist';
import PreparationGuidance from '../components/get-started/PreparationGuidance';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';
import { getGettingStartedContent, getMissingPreparation } from '../features/discovery/getGettingStartedContent.js';

const steps = [
  { label: 'Your setup', title: 'Start with the essentials.', description: 'Check what you have. Recommended and optional extras can wait.' },
  { label: 'Your space', title: 'Make a little room for music.', description: 'A safe, comfortable space makes getting started easier.' },
  { label: 'Your instrument', title: 'Get everything ready.', description: 'Follow these basic setup steps, then check your model’s manual for any differences.' },
  { label: 'Before you begin', title: 'A few things worth knowing.', description: 'Practical context and everyday care. The playing comes later.' },
  { label: 'Ready check', title: 'Ready for your first lesson?', description: 'Check what’s ready. This is your own preparation check, not a verification of your equipment.' },
];

const equipmentCategories = [
  { id: 'essential', label: 'Essential', description: 'Required for this setup.' },
  { id: 'recommended', label: 'Recommended', description: 'Helpful, but not required to continue.' },
  { id: 'optional', label: 'Optional', description: 'Only if they suit your needs.' },
];

function PreparationRecovery({ hasResults, unavailable }) {
  const headingRef = useRef(null);
  useEffect(() => { headingRef.current?.focus(); }, []);

  return (
    <ProductLayout currentStage={hasResults ? 'choose' : 'discover'} completedStages={hasResults ? ['discover'] : []} headerActions={<Link className="product-header__exit" to="/">Home</Link>}>
      <main className="results-page__main">
        <section className="results-page__empty" aria-labelledby="preparation-recovery-title">
          <SectionLabel>Get Started</SectionLabel>
          <h1 id="preparation-recovery-title" ref={headingRef} tabIndex={-1}>{unavailable ? 'This setup isn’t available yet.' : 'Choose an instrument first.'}</h1>
          <p>{hasResults ? 'Return to your matches to review your choice. Your discovery answers and recommendations are still here.' : 'Start with discovery to find your matches, then confirm an instrument.'}</p>
          <Link className="button button--primary" to={hasResults ? '/results' : '/discovery'}>{hasResults ? 'Return to Your Matches' : 'Start the discovery'}</Link>
        </section>
      </main>
    </ProductLayout>
  );
}

function InstrumentPreparation({ content }) {
  const navigate = useNavigate();
  const { getStarted, updateGetStarted, completeGetStarted, clearCandidateInstrument } = useDiscoveryJourney();
  const [showWarning, setShowWarning] = useState(false);
  const headingRef = useRef(null);
  const stepHeadingRef = useRef(null);
  const warningRef = useRef(null);
  const stepIndex = Number.isInteger(getStarted.step) ? Math.max(0, Math.min(steps.length - 1, getStarted.step)) : 0;
  const previousStepRef = useRef(stepIndex);
  const step = steps[stepIndex];
  const { checkedEquipment, checkedReadiness } = getStarted;
  const missing = getMissingPreparation(content, checkedEquipment, checkedReadiness);
  const requiredReadiness = content.readinessChecklist.filter((item) => item.required);
  const isReady = missing.equipment.length === 0 && missing.readiness.length === 0;

  useEffect(() => {
    headingRef.current?.focus();
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (previousStepRef.current !== stepIndex) {
      stepHeadingRef.current?.focus({ preventScroll: true });
      stepHeadingRef.current?.scrollIntoView({ block: 'start' });
    }
    previousStepRef.current = stepIndex;
  }, [stepIndex]);

  useEffect(() => {
    if (showWarning) {
      warningRef.current?.focus({ preventScroll: true });
      warningRef.current?.scrollIntoView({ block: 'start' });
    }
  }, [showWarning]);

  function goToStep(index) {
    setShowWarning(false);
    updateGetStarted({ step: index });
    if (index === stepIndex) stepHeadingRef.current?.focus();
  }

  function toggleItem(group, item, checked, required) {
    updateGetStarted((previous) => ({
      [group]: checked ? [...new Set([...previous[group], item.id])] : previous[group].filter((id) => id !== item.id),
      // Optional accessories never invalidate a previously completed preparation.
      completed: required && !checked ? false : previous.completed,
    }));
  }

  function changeSetup(setupId) {
    setShowWarning(false);
    updateGetStarted({ setupId, checkedEquipment: [], checkedReadiness: [], completed: false });
  }

  function startLearning() {
    completeGetStarted();
    navigate('/learn');
  }

  function finishPreparation() {
    if (!isReady) setShowWarning(true);
    else startLearning();
  }

  function selectStage(stage) {
    if (stage === 'discover') navigate('/discovery');
    if (stage === 'choose') { clearCandidateInstrument(); navigate('/results'); }
    if (stage === 'learn' && getStarted.completed) navigate('/learn');
  }

  return (
    <ProductLayout currentStage="get-started" completedStages={['discover', 'choose']} availableStages={getStarted.completed ? ['learn'] : []} onStageSelect={selectStage} headerActions={<Link className="product-header__exit" to="/">Home</Link>}>
      <main className="preparation-page">
        <header className="preparation-hero">
          <div>
            <SectionLabel>Get Started</SectionLabel>
            <p className="preparation-hero__eyebrow">YOUR CHOSEN INSTRUMENT</p>
            <h1 ref={headingRef} tabIndex={-1}>{content.name}</h1>
            <p className="preparation-hero__description">{content.intro}</p>
          </div>
          <div className="preparation-hero__actions">
            <Link to={`/choose/${content.id}`}>Review Instrument</Link>
            <Link to="/results" onClick={clearCandidateInstrument}>Change Instrument</Link>
          </div>
        </header>

        <nav className="preparation-nav" aria-label="Preparation steps">
          <ol>{steps.map((item, index) => (
            <li key={item.label}>
              <button type="button" className={`preparation-nav__step${stepIndex === index ? ' is-current' : ''}`} aria-current={stepIndex === index ? 'step' : undefined} aria-label={`${index + 1}. ${item.label}`} onClick={() => goToStep(index)}>
                <span className="preparation-nav__number" aria-hidden="true">{index + 1}</span>
                <span className="preparation-nav__label">{item.label}</span>
              </button>
            </li>
          ))}</ol>
        </nav>

        <section className="preparation-panel" aria-labelledby="preparation-step-title" key={stepIndex}>
          <div className="preparation-panel__intro">
            <p className="preparation-eyebrow">{String(stepIndex + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')} · {step.label}</p>
            <h2 id="preparation-step-title" ref={stepHeadingRef} tabIndex={-1}>{step.title}</h2>
            <p>{step.description}</p>
          </div>

          {stepIndex === 0 && (
            <div className="preparation-equipment">
              {content.setups.length > 0 && (
                <fieldset className="preparation-setup">
                  <legend>Which setup are you preparing?</legend>
                  <p>Still the same instrument. Choose the equipment guidance that fits your kit.</p>
                  <div className="preparation-setup__options">{content.setups.map((setup) => (
                    <label className={`preparation-setup__option${content.setupId === setup.id ? ' is-selected' : ''}`} key={setup.id}>
                      <input type="radio" name="drum-setup" value={setup.id} checked={content.setupId === setup.id} onChange={() => changeSetup(setup.id)} />
                      <span><strong>{setup.label}</strong><span>{setup.description}</span></span>
                    </label>
                  ))}</div>
                  <p>Changing setup clears these preparation checks.</p>
                </fieldset>
              )}
              <p className="preparation-notice">A simple preparation list, not a shopping list. Check items only when you have them; your checks stay here while you explore the app.</p>
              {equipmentCategories.map((category) => {
                const items = content.equipment[category.id];
                if (items.length === 0) return null;
                const checklist = (
                  <fieldset className="preparation-category">
                    <legend>{category.label}<span>{category.description}</span></legend>
                    <PreparationChecklist
                      items={items}
                      checkedItems={checkedEquipment}
                      onToggle={(item, checked) => toggleItem('checkedEquipment', item, checked, category.id === 'essential')}
                    />
                  </fieldset>
                );
                if (category.id === 'essential') return <div key={category.id}>{checklist}</div>;
                return (
                  <details className="preparation-extras" key={category.id}>
                    <summary>{category.label} extras <span>{items.length} items · not required</span></summary>
                    {checklist}
                  </details>
                );
              })}
              <p className="preparation-count" role="status">{content.equipment.essential.length - missing.equipment.length} of {content.equipment.essential.length} essentials checked</p>
            </div>
          )}

          {stepIndex === 1 && <PreparationGuidance items={content.practiceEnvironment} />}
          {stepIndex === 2 && <PreparationGuidance items={content.setupSteps} ordered />}
          {stepIndex === 3 && (
            <div className="preparation-before">
              <div>
                <h3 className="preparation-subheading">Before your first lesson</h3>
                <PreparationGuidance items={content.preparation} />
              </div>
              <details className="preparation-extras" open>
                <summary>Everyday care & safety</summary>
                <PreparationGuidance items={content.careAndSafety} />
              </details>
            </div>
          )}

          {stepIndex === 4 && (
            <div className="preparation-readiness">
              <div className="preparation-readiness__summary" role="status">
                <p><strong>{content.equipment.essential.length - missing.equipment.length} / {content.equipment.essential.length}</strong> essential equipment checked</p>
                <p><strong>{requiredReadiness.length - missing.readiness.length} / {requiredReadiness.length}</strong> required readiness checks</p>
              </div>
              <fieldset className="preparation-category">
                <legend>Before you begin<span>Only required checks affect readiness. Optional accessories can wait.</span></legend>
                <PreparationChecklist
                  kind="readiness"
                  items={content.readinessChecklist}
                  checkedItems={checkedReadiness}
                  onToggle={(item, checked) => toggleItem('checkedReadiness', item, checked, item.required)}
                />
              </fieldset>
              <p className="preparation-notice">{getStarted.completed ? 'Preparation complete. You can review your setup here or return to Learn.' : isReady ? 'Your essentials and readiness checks are complete. Your next stop is Learn.' : 'Still preparing? You can continue with a reminder of anything that’s missing.'}</p>
              {showWarning && (
                <section className="preparation-warning" aria-labelledby="preparation-warning-title">
                  <h3 id="preparation-warning-title" ref={warningRef} tabIndex={-1}>{isReady ? 'Your checks are complete.' : 'A few essentials still need a check.'}</h3>
                  <p>{isReady ? 'You can continue when you’re ready.' : 'You can continue, but take care of these before your first lesson. Unchecked items may simply need confirming.'}</p>
                  {!isReady && (
                    <ul>
                      {missing.equipment.map((item) => <li key={`equipment-${item.id}`}>{item.name}</li>)}
                      {missing.readiness.map((item) => <li key={`readiness-${item.id}`}>{item.label}</li>)}
                    </ul>
                  )}
                  <div className="preparation-warning__actions">
                    <button type="button" className="button button--primary" onClick={startLearning}>{isReady ? 'Continue to Learn' : 'Continue Anyway'}</button>
                    <button type="button" className="button button--secondary" onClick={() => goToStep(missing.equipment.length > 0 ? 0 : 4)}>Review Checklist</button>
                  </div>
                </section>
              )}
            </div>
          )}

          <footer className="preparation-panel__footer">
            {stepIndex === 0 ? (
              <Link className="preparation-back" to={`/choose/${content.id}`}>Review Instrument</Link>
            ) : (
              <button type="button" className="preparation-back" onClick={() => goToStep(stepIndex - 1)}>Previous</button>
            )}
            {stepIndex < steps.length - 1 ? (
              <button type="button" className="button button--primary" onClick={() => goToStep(stepIndex + 1)}>Continue <ArrowIcon /></button>
            ) : !showWarning && (
              <button type="button" className="button button--primary" onClick={finishPreparation}>{getStarted.completed ? 'Return to Learn' : 'I’m Ready to Learn'} <ArrowIcon /></button>
            )}
          </footer>
        </section>
        <p className="preparation-session-note">Your preparation checks are temporary and reset when this session ends. No equipment ownership is verified.</p>
      </main>
    </ProductLayout>
  );
}

function GetStartedPage() {
  const { recommendations, selectedInstrumentId, getStarted } = useDiscoveryJourney();
  const hasResults = recommendations.length > 0;
  const hasSelection = recommendations.some((match) => match.instrumentId === selectedInstrumentId);
  const content = hasSelection ? getGettingStartedContent(selectedInstrumentId, getStarted.setupId) : null;
  if (!content) return <PreparationRecovery hasResults={hasResults} unavailable={Boolean(selectedInstrumentId)} />;
  return <InstrumentPreparation key={content.id} content={content} />;
}

export default GetStartedPage;

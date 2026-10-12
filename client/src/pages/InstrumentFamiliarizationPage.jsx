import { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import ArrowIcon from '../components/ArrowIcon';
import ProductLayout from '../components/ProductLayout';
import SectionLabel from '../components/SectionLabel';
import FamiliarizationSection from '../components/instrument-familiarization/FamiliarizationSection';
import InstrumentParts from '../components/instrument-familiarization/InstrumentParts';
import { instrumentFamiliarization } from '../data/instrumentFamiliarization.js';
import { instruments } from '../data/instruments.js';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';

const sectionLinks = [
  { id: 'instrument-overview', label: 'Overview' },
  { id: 'instrument-parts', label: 'Parts' },
  { id: 'instrument-terms', label: 'Terms' },
  { id: 'instrument-equipment', label: 'Setup & equipment' },
  { id: 'instrument-role', label: 'In music' },
  { id: 'instrument-expectations', label: 'What to expect' },
  { id: 'instrument-selection', label: 'Your choice' },
];

const equipmentCategories = [
  { id: 'essential', label: 'Essential', description: 'The basic setup.' },
  { id: 'useful', label: 'Useful', description: 'Helpful everyday additions.' },
  { id: 'optional', label: 'Optional', description: 'Extras for your situation.' },
];

function FamiliarizationRecovery({ hasResults, unsupported, informational = false }) {
  const location = useLocation();
  const headingRef = useRef(null);

  useEffect(() => { headingRef.current?.focus(); }, [unsupported, hasResults]);

  return (
    <ProductLayout showJourneyStepper={!informational} currentStage={hasResults ? 'choose' : 'discover'} completedStages={hasResults ? ['discover'] : []} headerActions={<Link className="product-header__exit" to="/">Home</Link>}>
      <main className="results-page__main">
        <section className="results-page__empty" aria-labelledby="instrument-recovery-title">
          <SectionLabel>{informational ? 'Instrument guide' : 'Instrument discovery'}</SectionLabel>
          <h1 id="instrument-recovery-title" ref={headingRef} tabIndex={-1}>{unsupported ? 'That instrument isn’t here.' : 'Start with your matches.'}</h1>
          <p>{informational ? 'Return to comparison to explore a supported instrument.' : hasResults ? 'Return to your recommendations to explore an available instrument.' : 'Complete discovery first, then get to know the instruments that fit you.'}</p>
          <Link className="button button--primary" to={informational ? '/compare' : hasResults ? '/results' : '/discovery'} state={informational ? location.state : undefined}>{informational ? 'Back to comparison' : hasResults ? 'Back to My Matches' : 'Start the discovery'}</Link>
        </section>
      </main>
    </ProductLayout>
  );
}

function InstrumentOrientation({ instrument, informational = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { recommendations, selectedInstrumentId, exploreInstrument, selectInstrument, clearCandidateInstrument, getStarted } = useDiscoveryJourney();
  const headingRef = useRef(null);
  const confirmationRef = useRef(null);
  const isConfirmed = selectedInstrumentId === instrument.id;
  const previouslyConfirmedRef = useRef(isConfirmed);
  const currentChoice = recommendations.find((match) => match.instrumentId === selectedInstrumentId);
  const isPrepared = Boolean(currentChoice) && getStarted.instrumentId === selectedInstrumentId && getStarted.completed;
  const completedStages = isPrepared ? ['discover', 'choose', 'get-started'] : currentChoice ? ['discover', 'choose'] : ['discover'];

  useEffect(() => {
    // Direct links to a recommended instrument should establish the same candidate as the card CTA.
    if (!informational) exploreInstrument(instrument.id);
    headingRef.current?.focus();
    // React Router preserves scroll across pages; start each instrument at its introduction.
    window.scrollTo(0, 0);
  }, [instrument.id, exploreInstrument, informational]);

  function backToComparison() {
    const comparisonState = location.state;
    // Only app-created comparison links opt into history navigation. Direct visits use the route fallback.
    if (Array.isArray(comparisonState?.comparisonInstrumentIds) && window.history.state?.idx > 0) navigate(-1);
    else navigate('/compare', { state: comparisonState, replace: true });
  }

  function navigateToSection(event, sectionId) {
    if (!informational || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Section jumps must not add entries between the instrument guide and its comparison page.
    navigate(`${location.pathname}${location.search}#${sectionId}`, { replace: true, state: location.state });
    document.getElementById(sectionId)?.scrollIntoView({ block: 'start' });
  }

  function selectStage(stage) {
    if (informational) return;
    if (stage === 'discover') navigate('/discovery');
    if (stage === 'choose') {
      clearCandidateInstrument();
      navigate('/results');
    }
    if (stage === 'get-started' && currentChoice) navigate('/get-started');
    if (stage === 'learn' && isPrepared) navigate('/learn');
  }

  function confirmInstrument() {
    if (informational) return;
    selectInstrument(instrument.id);
  }

  useEffect(() => {
    if (!informational && isConfirmed && !previouslyConfirmedRef.current) confirmationRef.current?.focus();
    previouslyConfirmedRef.current = isConfirmed;
  }, [isConfirmed, informational]);

  return (
    <ProductLayout
      showJourneyStepper={!informational}
      currentStage="choose"
      completedStages={completedStages}
      availableStages={isPrepared ? ['learn'] : currentChoice ? ['get-started'] : []}
      onStageSelect={selectStage}
      headerActions={<Link className="product-header__exit" to="/">Home</Link>}
    >
      <main className="familiarization-page">
        {informational ? (
          <button className="familiarization-back" type="button" onClick={backToComparison}>Back to comparison</button>
        ) : (
          <Link className="familiarization-back" to="/results" onClick={clearCandidateInstrument}>Back to My Matches</Link>
        )}

        <section className="familiarization-hero" id="instrument-overview" aria-labelledby="instrument-title">
          <div className="familiarization-hero__copy">
            <SectionLabel>{informational ? 'Instrument guide' : 'Meet your instrument'}</SectionLabel>
            <p className="familiarization-hero__family">{instrument.family}</p>
            <h1 id="instrument-title" ref={headingRef} tabIndex={-1}>{instrument.name}</h1>
            <p className="familiarization-hero__description">{instrument.overview.description}</p>
            <ul className="familiarization-tags" aria-label="Common musical uses">
              {instrument.overview.commonUses.map((use) => <li key={use}>{use}</li>)}
            </ul>
          </div>
          <aside className="familiarization-hero__note" aria-label="Why choose this instrument">
            <span className="familiarization-eyebrow">ITS PLACE IN MUSIC</span>
            <p>{instrument.overview.musicalRole}</p>
            <h2>Why it might be your fit</h2>
            <p>{instrument.overview.whyChoose}</p>
          </aside>
        </section>

        {!informational && currentChoice && !isConfirmed && <p className="familiarization-current-choice">Your current choice is <strong>{currentChoice.instrumentName}</strong>. Exploring this option won’t change it until you confirm.</p>}

        <nav className="familiarization-nav" aria-label="Explore this instrument">
          {sectionLinks.filter((section) => !informational || section.id !== 'instrument-selection').map((section) => <a href={`#${section.id}`} key={section.id} onClick={(event) => navigateToSection(event, section.id)}>{section.label}</a>)}
        </nav>

        <FamiliarizationSection id="instrument-parts" label="01 / Get acquainted" title="Know the instrument." description="Select a part to see what it is and where it belongs.">
          <InstrumentParts instrument={instrument} />
        </FamiliarizationSection>

        <FamiliarizationSection id="instrument-terms" label="02 / The vocabulary" title="Words you’ll hear." description="A few terms that make conversations, instrument descriptions, and your first steps easier to understand.">
          <ul className="familiarization-glossary">
            {instrument.terms.map(({ term, definition }) => (
              <li key={term}>
                <details className="familiarization-term">
                  <summary>{term}<span className="familiarization-term__toggle" aria-hidden="true">+</span></summary>
                  <p>{definition}</p>
                </details>
              </li>
            ))}
          </ul>
        </FamiliarizationSection>

        <FamiliarizationSection id="instrument-equipment" label="03 / The setup" title="What goes with it." description={instrument.configuration.description}>
          {instrument.configuration.chains.length > 0 && (
            <div className="familiarization-configurations">
              {instrument.configuration.chains.map((chain) => (
                <div className="familiarization-configuration" key={chain.label}>
                  <h3>{chain.label}</h3>
                  <ol className="familiarization-chain">
                    {chain.items.map((item, index) => (
                      <li key={item.name}>
                        <span className="familiarization-chain__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                        <div><h4>{item.name}</h4><p>{item.description}</p></div>
                        {index < chain.items.length - 1 && <span className="familiarization-chain__connector" aria-hidden="true"><ArrowIcon /></span>}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}
          <div className="familiarization-equipment">
            {equipmentCategories.map((category) => {
              const items = instrument.equipment.filter((item) => item.category === category.id);
              if (items.length === 0) return null;
              return (
                <article className="familiarization-equipment__category" key={category.id}>
                  <h3>{category.label}</h3><p>{category.description}</p>
                  <ul>{items.map((item) => <li key={item.name}><strong>{item.name}</strong><p>{item.description}</p></li>)}</ul>
                </article>
              );
            })}
          </div>
        </FamiliarizationSection>

        <FamiliarizationSection id="instrument-role" label="04 / In the mix" title="Where it fits in music." description="Instruments can fill several roles. These are some of the places this one commonly belongs.">
          <div className="familiarization-role-grid">
            {instrument.roles.map((role, index) => <article className="familiarization-info-card" key={role.name}><span className="familiarization-info-card__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{role.name}</h3><p>{role.description}</p></article>)}
          </div>
          <div className="familiarization-concepts">
            <h3>A few useful concepts</h3>
            <div className="familiarization-concepts__grid">
              {instrument.concepts.map((concept) => (
                <article className="familiarization-concept" key={concept.name}>
                  <h4>{concept.name}</h4><p>{concept.description}</p>
                  {concept.callout && <p className="familiarization-concept__callout">{concept.callout}</p>}
                </article>
              ))}
            </div>
          </div>
        </FamiliarizationSection>

        <FamiliarizationSection id="instrument-expectations" label="05 / Everyday life" title="What to expect." description="A realistic picture of having this instrument around, before you begin playing.">
          <div className="familiarization-ownership">
            {instrument.expectations.ownership.map((expectation) => <article className="familiarization-info-card" key={expectation.name}><h3>{expectation.name}</h3><p>{expectation.description}</p></article>)}
          </div>
          <div className="familiarization-beginner-note">
            <h3>A little reassurance for the beginning</h3>
            <ul>{instrument.expectations.beginnerNotes.map((note) => <li key={note}>{note}</li>)}</ul>
          </div>
        </FamiliarizationSection>

        {!informational && <section className="familiarization-selection-frame" id="instrument-selection" aria-labelledby="instrument-selection-title">
          <div className="familiarization-selection">
            <SectionLabel>{isConfirmed ? 'Choose complete' : 'Your choice'}</SectionLabel>
            <h2 id="instrument-selection-title" ref={confirmationRef} tabIndex={-1}>{isConfirmed ? `${instrument.name} selected.` : 'Does this feel like your starting point?'}</h2>
            <p>{isConfirmed ? `You’ve chosen ${instrument.name}. Your InstruMuse journey will use this choice to personalize what comes next.` : 'You know a little more about the instrument now. Choose it when you’re comfortable, or explore another match.'}</p>
            <p className="familiarization-selection__note">You can change your instrument without retaking discovery.</p>
            <div className="familiarization-selection__actions">
              <Link className="button button--secondary" to="/results" onClick={clearCandidateInstrument}>{isConfirmed ? 'Change Instrument' : 'Back to My Matches'}</Link>
              {isConfirmed ? (
                <Link className="button button--primary" to="/get-started">Continue to Get Started <ArrowIcon /></Link>
              ) : (
                <button className="button button--primary" type="button" onClick={confirmInstrument}>Choose {instrument.name}</button>
              )}
            </div>
          </div>
        </section>}
      </main>
    </ProductLayout>
  );
}

function InstrumentFamiliarizationPage({ informational = false }) {
  const { instrumentId } = useParams();
  const { recommendations } = useDiscoveryJourney();
  // Informational routes use canonical instruments; choosing still requires a recommendation.
  const instrument = Object.hasOwn(instrumentFamiliarization, instrumentId) ? instrumentFamiliarization[instrumentId] : null;
  const hasResults = recommendations.length > 0;
  const isRecommended = recommendations.some((match) => match.instrumentId === instrumentId);
  const isSupported = instruments.some((candidate) => candidate.id === instrumentId);

  if (!instrument || !isSupported || (!informational && !isRecommended)) return <FamiliarizationRecovery hasResults={hasResults} unsupported={!instrument || !isSupported} informational={informational} />;
  return <InstrumentOrientation key={`${informational ? 'information' : 'choose'}-${instrument.id}`} instrument={instrument} informational={informational} />;
}

export default InstrumentFamiliarizationPage;

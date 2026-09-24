import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import ArrowIcon from '../components/ArrowIcon';
import ProductLayout from '../components/ProductLayout';
import SectionLabel from '../components/SectionLabel';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';

function GetStartedPage() {
  const navigate = useNavigate();
  const headingRef = useRef(null);
  const { recommendations, selectedInstrumentId } = useDiscoveryJourney();
  const selected = recommendations.find((item) => item.instrumentId === selectedInstrumentId);
  const hasResults = recommendations.length > 0;
  const currentStage = selected ? 'get-started' : hasResults ? 'choose' : 'discover';
  const completedStages = selected ? ['discover', 'choose'] : hasResults ? ['discover'] : [];

  useEffect(() => { headingRef.current?.focus(); }, []);

  function handleStageSelect(stage) {
    if (stage === 'discover') navigate('/discovery');
    if (stage === 'choose' && hasResults) navigate('/results');
  }

  return (
    <ProductLayout
      currentStage={currentStage}
      completedStages={completedStages}
      onStageSelect={handleStageSelect}
      headerActions={<Link className="product-header__exit" to="/">Exit journey <span aria-hidden="true">↗</span></Link>}
    >
      <main className="quiz-page__main">
        <div className="quiz-page__intro">
          <SectionLabel>{selected ? 'Your next step' : 'Instrument discovery'}</SectionLabel>
          <h1 ref={headingRef} tabIndex={-1}>{selected ? 'A good beginning starts here.' : 'Find your starting point.'}</h1>
        </div>
        <section className="quiz-card quiz-finish get-started-page__card" aria-labelledby="get-started-title">
          <div className="quiz-finish__symbol" aria-hidden="true">♫</div>
          <span className="quiz-card__eyebrow">{selected ? 'YOUR INSTRUMENT' : 'ONE STEP AT A TIME'}</span>
          <h2 id="get-started-title">{selected ? selected.instrumentName : hasResults ? 'Choose an instrument first.' : 'Take the discovery quiz first.'}</h2>
          <p>{selected
            ? 'You’ve chosen where to begin. Guided first steps for this instrument are coming next.'
            : hasResults
              ? 'Your matches are ready. Choose one to move forward.'
              : 'A few questions will help you find instruments that fit.'}</p>
          <div className="quiz-finish__actions">
            <Link className="button button--primary" to={hasResults ? '/results' : '/discovery'}>
              {hasResults ? 'View your matches' : 'Start the discovery'} <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>
    </ProductLayout>
  );
}

export default GetStartedPage;

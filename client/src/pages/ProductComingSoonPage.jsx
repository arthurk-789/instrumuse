import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import ProductLayout from '../components/ProductLayout';
import SectionLabel from '../components/SectionLabel';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';

const stages = {
  learn: { label: 'Learn', title: 'Your first notes are next.', description: 'Your preparation is complete. Guided learning is coming soon. There are no lessons to start just yet.' },
  progress: { label: 'Progress', title: 'Room to grow, at your pace.', description: 'Progress tracking is coming soon. Your journey starts with finding an instrument that fits.' },
};

// Reserved product routes, not learning content or persisted progress.
function ProductComingSoonPage({ stage }) {
  const navigate = useNavigate();
  const headingRef = useRef(null);
  const { recommendations, selectedInstrumentId, getStarted } = useDiscoveryJourney();
  const hasResults = recommendations.length > 0;
  const hasSelection = recommendations.some((match) => match.instrumentId === selectedInstrumentId);
  const isPrepared = hasSelection && getStarted.instrumentId === selectedInstrumentId && getStarted.completed;
  const completedStages = isPrepared ? ['discover', 'choose', 'get-started'] : hasSelection ? ['discover', 'choose'] : hasResults ? ['discover'] : [];
  const availableStages = isPrepared ? ['learn'] : hasSelection ? ['get-started'] : hasResults ? ['choose'] : ['discover'];
  const needsPreparation = stage === 'learn' && !isPrepared;
  const currentStage = needsPreparation ? hasSelection ? 'get-started' : hasResults ? 'choose' : 'discover' : stage;
  const content = needsPreparation ? {
    label: 'Before you learn',
    title: hasSelection ? 'Get your setup ready first.' : 'Find your starting point.',
    description: hasSelection ? 'Review your equipment, space, and readiness before continuing to Learn.' : 'Complete discovery and choose an instrument before preparing for your first lesson.',
  } : stages[stage];

  useEffect(() => { headingRef.current?.focus(); }, [stage]);

  function selectStage(nextStage) {
    if (nextStage === 'discover') navigate('/discovery');
    if (nextStage === 'choose' && hasResults) navigate('/results');
    if (nextStage === 'get-started' && hasSelection) navigate('/get-started');
    if (nextStage === 'learn' && isPrepared) navigate('/learn');
  }

  return (
    <ProductLayout currentStage={currentStage} completedStages={completedStages} availableStages={availableStages} onStageSelect={selectStage} headerActions={<Link className="product-header__exit" to="/">Home</Link>}>
      <main className="quiz-page__main">
        <section className="results-page__empty" aria-labelledby="coming-soon-title">
          <SectionLabel>{content.label}</SectionLabel>
          <h1 id="coming-soon-title" ref={headingRef} tabIndex={-1}>{content.title}</h1>
          <p>{content.description}</p>
          <Link className="button button--primary" to={hasSelection ? '/get-started' : hasResults ? '/results' : '/discovery'}>
            {hasSelection ? isPrepared ? 'Review your preparation' : 'Continue to Get Started' : hasResults ? 'View your matches' : 'Start the discovery'}
          </Link>
        </section>
      </main>
    </ProductLayout>
  );
}

export default ProductComingSoonPage;

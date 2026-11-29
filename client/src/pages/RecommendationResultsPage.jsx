import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import ProductLayout from '../components/ProductLayout';
import RecommendationCard from '../components/RecommendationCard';
import InstrumentCatalogLink from '../components/InstrumentCatalogLink';
import SectionLabel from '../components/SectionLabel';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';
import { selectDisplayedMatches } from '../features/recommendations/selectDisplayedMatches.js';

function RecommendationResultsPage() {
  const navigate = useNavigate();
  const headingRef = useRef(null);
  const { preferences, recommendations, selectedInstrumentId, exploreInstrument, getStarted } = useDiscoveryJourney();
  const resultsAreUsable = Array.isArray(recommendations) && recommendations.length > 0
    && recommendations.every((match) => typeof match?.instrumentId === 'string'
      && typeof match.instrumentName === 'string'
      && Number.isFinite(match.score) && match.score >= 0 && match.score <= 1
      && Array.isArray(match.strengths) && Array.isArray(match.tradeoffs)
      && Array.isArray(match.constraints));
  const topMatches = resultsAreUsable ? selectDisplayedMatches(recommendations, preferences?.discoveryClass) : [];
  const hasSelection = resultsAreUsable && recommendations.some((match) => match.instrumentId === selectedInstrumentId);
  const isPrepared = hasSelection && getStarted.instrumentId === selectedInstrumentId && getStarted.completed;
  const completedStages = isPrepared ? ['discover', 'choose', 'get-started'] : hasSelection ? ['discover', 'choose'] : resultsAreUsable ? ['discover'] : [];

  useEffect(() => { headingRef.current?.focus(); }, []);

  function exploreMatch(instrumentId) {
    exploreInstrument(instrumentId);
    navigate(`/choose/${instrumentId}`);
  }

  function selectStage(stage) {
    if (stage === 'discover') navigate('/discovery');
    if (stage === 'get-started' && hasSelection) navigate('/get-started');
    if (stage === 'learn' && isPrepared) navigate('/learn');
  }

  return (
    <ProductLayout
      currentStage={resultsAreUsable ? 'choose' : 'discover'}
      completedStages={completedStages}
      availableStages={isPrepared ? ['learn'] : hasSelection ? ['get-started'] : []}
      onStageSelect={selectStage}
      headerActions={<Link className="product-header__exit" to="/">Home</Link>}
    >
      <main className="results-page__main">
        {topMatches.length === 0 ? (
          <section className="results-page__empty" aria-labelledby="results-empty-title">
            <SectionLabel>Instrument discovery</SectionLabel>
            <h1 id="results-empty-title" ref={headingRef} tabIndex={-1}>Your matches aren't here yet.</h1>
            <p>Take the discovery quiz to find instruments that fit your music and your life.</p>
            <Link className="button button--primary" to="/discovery">Start the discovery</Link>
          </section>
        ) : (
          <>
            <div className="results-page__intro">
              <SectionLabel pulse>Your instrument matches</SectionLabel>
              <h1 ref={headingRef} tabIndex={-1}>Here's where you could begin.</h1>
              <p>These are your strongest matches, including an option that fits how you’d like to make music if you chose a preference. Explore each instrument before deciding where to begin.</p>
              <p className="results-page__score-note">Match percentages are compatibility scores, not a guarantee that an instrument is right for you.</p>
            </div>

            <div className="results-page__cards">
              <RecommendationCard
                recommendation={topMatches[0]}
                rank={1}
                featured
                selected={topMatches[0].instrumentId === selectedInstrumentId}
                onExplore={exploreMatch}
              />
              {topMatches.length > 1 && (
                <section className="results-page__alternatives" aria-label="Other instrument matches">
                  {topMatches.slice(1).map((recommendation, index) => (
                    <RecommendationCard
                      key={recommendation.instrumentId}
                      recommendation={recommendation}
                      rank={index + 2}
                      selected={recommendation.instrumentId === selectedInstrumentId}
                      onExplore={exploreMatch}
                    />
                  ))}
                </section>
              )}
            </div>

            <div className="results-page__afterword">
              <p>Still deciding? You can revisit your answers before choosing.</p>
              <Link to="/discovery">Return to discovery</Link>
              <InstrumentCatalogLink>Browse all supported instruments</InstrumentCatalogLink>
            </div>
          </>
        )}
      </main>
    </ProductLayout>
  );
}

export default RecommendationResultsPage;

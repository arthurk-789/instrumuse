import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import ProductLayout from '../components/ProductLayout';
import RecommendationCard from '../components/RecommendationCard';
import SectionLabel from '../components/SectionLabel';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';

function RecommendationResultsPage() {
  const navigate = useNavigate();
  const headingRef = useRef(null);
  const { recommendations, selectedInstrumentId, selectInstrument } = useDiscoveryJourney();
  const resultsAreUsable = Array.isArray(recommendations) && recommendations.length > 0
    && recommendations.every((match) => typeof match?.instrumentId === 'string'
      && typeof match.instrumentName === 'string'
      && Number.isFinite(match.score) && match.score >= 0 && match.score <= 1
      && Array.isArray(match.strengths) && Array.isArray(match.tradeoffs)
      && Array.isArray(match.constraints));
  const topMatches = resultsAreUsable ? recommendations.slice(0, 3) : [];

  useEffect(() => { headingRef.current?.focus(); }, []);

  function chooseInstrument(instrumentId) {
    selectInstrument(instrumentId);
    navigate('/get-started');
  }

  function selectStage(stage) {
    if (stage === 'discover') navigate('/discovery');
    if (stage === 'get-started' && resultsAreUsable && selectedInstrumentId) navigate('/get-started');
  }

  return (
    <ProductLayout
      currentStage={resultsAreUsable ? 'choose' : 'discover'}
      completedStages={resultsAreUsable ? ['discover'] : []}
      availableStages={resultsAreUsable && selectedInstrumentId ? ['get-started'] : []}
      onStageSelect={selectStage}
      headerActions={<Link className="product-header__exit" to="/">Home <span aria-hidden="true">↗</span></Link>}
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
              <p>These instruments rose to the top based on your answers. Explore the fit, consider the tradeoffs, and choose the one you want to start with.</p>
              <p className="results-page__score-note">Match percentages are compatibility scores, not a guarantee that an instrument is right for you.</p>
            </div>

            <div className="results-page__cards">
              <RecommendationCard
                recommendation={topMatches[0]}
                rank={1}
                featured
                selected={topMatches[0].instrumentId === selectedInstrumentId}
                onChoose={chooseInstrument}
              />
              {topMatches.length > 1 && (
                <section className="results-page__alternatives" aria-label="Other instrument matches">
                  {topMatches.slice(1).map((recommendation, index) => (
                    <RecommendationCard
                      key={recommendation.instrumentId}
                      recommendation={recommendation}
                      rank={index + 2}
                      selected={recommendation.instrumentId === selectedInstrumentId}
                      onChoose={chooseInstrument}
                    />
                  ))}
                </section>
              )}
            </div>

            <div className="results-page__afterword">
              <p>Still deciding? You can revisit your answers before choosing.</p>
              <Link to="/discovery">Return to discovery <span aria-hidden="true">→</span></Link>
            </div>
          </>
        )}
      </main>
    </ProductLayout>
  );
}

export default RecommendationResultsPage;

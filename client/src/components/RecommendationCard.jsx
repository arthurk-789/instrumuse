import ArrowIcon from './ArrowIcon';

function RecommendationCard({ recommendation, rank, featured = false, selected = false, onExplore }) {
  const strengths = Array.isArray(recommendation.strengths)
    ? recommendation.strengths.filter((factor) => typeof factor?.label === 'string').slice(0, featured ? 4 : 2)
    : [];
  const tradeoffs = Array.isArray(recommendation.tradeoffs)
    ? recommendation.tradeoffs.filter((factor) => factor?.source !== 'constraint' && typeof factor?.label === 'string').slice(0, featured ? 3 : 1)
    : [];
  const constraints = Array.isArray(recommendation.constraints)
    ? recommendation.constraints.filter((constraint) => typeof constraint?.label === 'string')
    : [];
  const secondaryStrength = recommendation.secondaryStrength;
  const matchPercent = Math.round(Math.max(0, Math.min(1, recommendation.score)) * 100);
  const titleId = `recommendation-${recommendation.instrumentId}-title`;

  const card = (
    <article className={`recommendation-card${featured ? ' recommendation-card--featured' : ''}`} aria-labelledby={titleId}>
      <div className="recommendation-card__top">
        <div className="recommendation-card__identity">
          <span className="recommendation-card__rank">{featured ? '01 / Your strongest match' : `${String(rank).padStart(2, '0')} / Another option`}</span>
          <h2 id={titleId}>{recommendation.instrumentName}</h2>
          {selected && <span className="recommendation-card__selected">Your current choice</span>}
        </div>
        <div className="recommendation-card__score" aria-label={`${matchPercent} percent compatibility match`}>
          <strong>{matchPercent}%</strong>
          <span>Match</span>
        </div>
      </div>

      {(strengths.length > 0 || tradeoffs.length > 0) && (
        <div className="recommendation-card__details">
          {strengths.length > 0 && (
            <div className="recommendation-card__reason-group">
              <h3>Why it fits</h3>
              <ul className="recommendation-card__reasons recommendation-card__reasons--strengths">
                {strengths.map((factor) => <li key={`${factor.source}-${factor.factor}`}>{factor.label}</li>)}
                {featured && secondaryStrength && (
                  <li>{secondaryStrength.tier === 'nuance' ? 'A smaller factor: ' : 'Also fits: '}{secondaryStrength.label}</li>
                )}
              </ul>
            </div>
          )}
          {tradeoffs.length > 0 && (
            <div className="recommendation-card__reason-group">
              <h3>Where it fits less well</h3>
              <ul className="recommendation-card__reasons recommendation-card__reasons--tradeoffs">
                {tradeoffs.map((factor) => <li key={`${factor.source}-${factor.factor}`}>{factor.label}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}

      {constraints.length > 0 && (
        <div className="recommendation-card__constraints" aria-label="Practical considerations">
          {constraints.map((constraint) => (
            <div className="recommendation-card__constraint" key={constraint.factor}>
              <span className="recommendation-card__constraint-icon" aria-hidden="true">!</span>
              <p><strong>{constraint.conflict ? 'Important consideration' : 'Keep in mind'}</strong> {constraint.label}.</p>
            </div>
          ))}
        </div>
      )}

      <div className="recommendation-card__footer">
        <button
          className={`button ${featured ? 'button--primary' : 'button--secondary'} recommendation-card__choose`}
          type="button"
          onClick={() => onExplore(recommendation.instrumentId)}
          aria-label={`Explore ${recommendation.instrumentName}`}
        >
          Explore this instrument <ArrowIcon />
        </button>
      </div>
    </article>
  );

  return featured ? <div className="recommendation-card-frame">{card}</div> : card;
}

export default RecommendationCard;

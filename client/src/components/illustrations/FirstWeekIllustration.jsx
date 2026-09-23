function FirstWeekIllustration() {
  return (
    <div className="momentum-visual" data-reveal role="img" aria-label="Illustration of a first week plan: get to know your instrument, make your first sound, and find a little rhythm">
      <div className="momentum-visual__glow" aria-hidden="true" />
      <div className="practice-card">
        <div className="practice-card__heading"><span>YOUR FIRST WEEK</span><span className="practice-card__status"><i /> IN MOTION</span></div>
        <h3>Small steps. Real music.</h3>
        <div className="practice-card__progress"><span /></div>
        <div className="practice-card__row"><span className="practice-card__check">✓</span><div><strong>Get to know your instrument</strong><small>Day 01 · A simple introduction</small></div></div>
        <div className="practice-card__row"><span className="practice-card__check">✓</span><div><strong>Make your first sound</strong><small>Day 02 · Your first notes</small></div></div>
        <div className="practice-card__row practice-card__row--next"><span className="practice-card__next">03</span><div><strong>Find a little rhythm</strong><small>Up next · 15 minutes</small></div><span className="practice-card__play">▶</span></div>
      </div>
      <div className="momentum-visual__badge" aria-hidden="true"><span>↗</span> ONE NOTE AT A TIME</div>
    </div>
  );
}

export default FirstWeekIllustration;

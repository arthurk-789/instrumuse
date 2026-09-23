function HeroIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__canvas">
        <div className="hero-art__ring hero-art__ring--outer" />
        <div className="hero-art__ring hero-art__ring--inner" />
        <div className="hero-art__disc"><span /><span /><span /></div>
        <div className="hero-art__orbit hero-art__orbit--one" />
        <div className="hero-art__orbit hero-art__orbit--two" />
        <div className="hero-art__dots"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="hero-art__corner" />
        <div className="floating-card floating-card--match">
          <span className="floating-card__eyebrow">YOUR MATCH / 01</span>
          <div className="floating-card__match-row"><span className="floating-card__icon">♩</span><strong>Keyboard</strong></div>
          <span className="floating-card__divider" />
          <span className="floating-card__reason"><span>✓</span> Fits your space and schedule</span>
          <span className="floating-card__reason"><span>✓</span> Great for the sounds you love</span>
        </div>
        <div className="floating-card floating-card--taste"><span className="floating-card__small-dot" />YOUR SOUND <strong>Warm + expressive</strong></div>
        <div className="floating-card floating-card--time"><span>↗</span><strong>15 min</strong><small>to begin</small></div>
      </div>
    </div>
  );
}

export default HeroIllustration;

function RecommendationIllustration() {
  return (
    <div className="match-preview" aria-hidden="true">
      <div className="match-preview__top"><span>YOUR MATCHES</span><span>01 / 03</span></div>
      <div className="match-preview__instrument">
        <span className="match-preview__symbol">♫</span>
        <div><strong>Keyboard</strong><small>Expressive · adaptable · beginner-friendly</small></div>
        <span className="match-preview__arrow">↗</span>
      </div>
      <div className="match-preview__bar"><span /></div>
      <div className="match-preview__tags"><span>Apartment friendly</span><span>Flexible budget</span></div>
    </div>
  );
}

export default RecommendationIllustration;

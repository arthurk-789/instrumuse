function StoryCard({ quote, label, detail, index }) {
  return (
    <article className={`story-card${index === 1 ? ' story-card--featured' : ''}`} data-reveal>
      <span className="story-card__quote" aria-hidden="true">“</span>
      <blockquote>{quote}</blockquote>
      <div className="story-card__footer">
        <span className="story-card__avatar" aria-hidden="true">{index + 1}</span>
        <div><strong>{label}</strong><span>{detail}</span></div>
      </div>
    </article>
  );
}

export default StoryCard;

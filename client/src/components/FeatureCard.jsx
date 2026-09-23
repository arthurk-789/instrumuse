import FeatureIcon from './FeatureIcon';

function FeatureCard({ icon, title, description, index }) {
  return (
    <article className="feature-card" data-reveal>
      <div className="feature-card__icon"><FeatureIcon name={icon} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="feature-card__index">{index}</span>
    </article>
  );
}

export default FeatureCard;

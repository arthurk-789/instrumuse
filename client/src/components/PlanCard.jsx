import { Link } from 'react-router';
import ArrowIcon from './ArrowIcon';

function PlanCard({ icon, eyebrow, title, description, price, priceNote, benefits, href, action, actionId, onAction, featured = false }) {
  const content = (
    <>
      <div className="plan-card__top"><span className="plan-card__icon">{icon}</span><span className="plan-card__eyebrow">{eyebrow}</span></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {price && <div className="plan-card__price">{price} {priceNote && <span>{priceNote}</span>}</div>}
      <ul>{benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
      <Link id={actionId} className={`button ${featured ? 'button--primary' : 'button--secondary'} plan-card__button`} to={href} onClick={onAction}>{action} <ArrowIcon /></Link>
    </>
  );

  if (featured) {
    return <div className="plan-card-frame" data-reveal><article className="plan-card plan-card--featured">{content}</article></div>;
  }

  return <article className="plan-card" data-reveal>{content}</article>;
}

export default PlanCard;

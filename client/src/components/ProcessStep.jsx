import ArrowIcon from './ArrowIcon';

function ProcessStep({ number, title, description, showConnector = false }) {
  return (
    <article className="process-step" data-reveal>
      <div className="process-step__top">
        <span className="process-step__number">{number}</span>
        {showConnector && <span className="process-step__connector" aria-hidden="true"><ArrowIcon /></span>}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default ProcessStep;

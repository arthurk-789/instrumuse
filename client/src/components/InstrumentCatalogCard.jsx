function InstrumentCatalogCard({ instrument }) {
  const titleId = `catalog-${instrument.id}`;

  return (
    <article className="instrument-catalog-card" aria-labelledby={titleId}>
      <div className="instrument-catalog-card__intro">
        <h2 id={titleId}>{instrument.name}</h2>
        <p>{instrument.description}</p>
      </div>

      <div className="instrument-catalog-card__details">
        <div className="instrument-catalog-card__group">
          <h3>Pros</h3>
          <ul className="instrument-catalog-card__list instrument-catalog-card__list--pros">
            {instrument.pros.map((pro) => <li key={pro}>{pro}</li>)}
          </ul>
        </div>

        <div className="instrument-catalog-card__group">
          <h3>Considerations</h3>
          <ul className="instrument-catalog-card__list instrument-catalog-card__list--considerations">
            {instrument.considerations.map((consideration) => <li key={consideration}>{consideration}</li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default InstrumentCatalogCard;

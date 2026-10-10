import SectionLabel from '../SectionLabel';

function FamiliarizationSection({ id, label, title, description, children }) {
  return (
    <section className="familiarization-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="familiarization-section__intro">
        <SectionLabel>{label}</SectionLabel>
        <h2 id={`${id}-title`}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </section>
  );
}

export default FamiliarizationSection;

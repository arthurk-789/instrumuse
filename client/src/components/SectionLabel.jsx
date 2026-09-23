function SectionLabel({ children, light = false, pulse = false }) {
  return (
    <div className={`section-label${light ? ' section-label--light' : ''}`}>
      <span className={`section-label__dot${pulse ? ' section-label__dot--pulse' : ''}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default SectionLabel;

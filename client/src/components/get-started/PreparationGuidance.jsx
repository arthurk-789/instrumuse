function PreparationGuidance({ items, ordered = false }) {
  const List = ordered ? 'ol' : 'ul';
  if (items.length === 0) {
    return <p className="preparation-notice">This guidance isn’t available yet. Follow your instrument’s manual for model-specific preparation and safety.</p>;
  }

  return (
    <List className={`preparation-guidance${ordered ? ' preparation-guidance--ordered' : ''}`}>
      {items.map((item, index) => (
        <li key={item.id}>
          <span className="preparation-guidance__marker" aria-hidden="true">{ordered ? String(index + 1).padStart(2, '0') : '✓'}</span>
          <div><h3>{item.title}</h3><p>{item.description}</p></div>
        </li>
      ))}
    </List>
  );
}

export default PreparationGuidance;

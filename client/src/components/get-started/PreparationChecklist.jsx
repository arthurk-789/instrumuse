function PreparationChecklist({ items, checkedItems, onToggle, kind = 'equipment' }) {
  return (
    <ul className={`preparation-checklist preparation-checklist--${kind}`}>
      {items.map((item) => {
        const checked = checkedItems.includes(item.id);
        return (
          <li key={item.id}>
            <label className={`preparation-check${checked ? ' is-checked' : ''}`}>
              <input type="checkbox" checked={checked} onChange={(event) => onToggle(item, event.target.checked)} />
              <span className="preparation-check__copy">
                <span className="preparation-check__title">{kind === 'equipment' ? item.name : item.label}</span>
                {item.description && <span className="preparation-check__description">{item.description}</span>}
                <span className="preparation-check__status">{kind === 'equipment'
                  ? checked ? 'I have this' : 'Check when you have this'
                  : item.required ? 'Required to begin' : 'Helpful but optional'}</span>
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

export default PreparationChecklist;

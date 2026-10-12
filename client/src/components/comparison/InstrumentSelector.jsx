function InstrumentSelector({ index, value, instruments, selectedIds, onChange, onRemove, inputRef }) {
  const inputId = `comparison-instrument-${index + 1}`;

  return (
    <div className="comparison-selector">
      <div className="comparison-selector__label-row">
        <label htmlFor={inputId}>Instrument {String(index + 1).padStart(2, '0')}</label>
        {onRemove && (
          <button className="comparison-selector__remove" type="button" onClick={onRemove} aria-label="Remove third instrument">
            Remove <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
      <select id={inputId} ref={inputRef} value={value} onChange={(event) => onChange(event.target.value)}>
        {instruments.map((instrument) => (
          <option key={instrument.id} value={instrument.id} disabled={selectedIds.includes(instrument.id) && instrument.id !== value}>
            {instrument.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default InstrumentSelector;

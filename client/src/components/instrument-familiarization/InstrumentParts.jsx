import { useState } from 'react';
import InstrumentDiagram from './InstrumentDiagram';

function InstrumentParts({ instrument }) {
  const [activePartId, setActivePartId] = useState(instrument.parts[0].id);
  const activePart = instrument.parts.find((part) => part.id === activePartId);

  return (
    <div className="instrument-parts">
      <figure className="instrument-parts__visual">
        <InstrumentDiagram type={instrument.diagramType} instrumentName={instrument.name} parts={instrument.parts} activePartId={activePartId} />
        <figcaption>A simplified view. Details and controls vary between models.</figcaption>
      </figure>
      <div className="instrument-parts__explorer">
        <ul className="instrument-parts__options" aria-label="Instrument parts">
          {instrument.parts.map((part, index) => (
            <li key={part.id}>
              <button className={`instrument-parts__option${part.id === activePartId ? ' is-active' : ''}`} type="button" aria-pressed={part.id === activePartId} aria-controls="instrument-part-description" onClick={() => setActivePartId(part.id)}>
                <span className="instrument-parts__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {part.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="instrument-parts__description" id="instrument-part-description" aria-live="polite" aria-atomic="true">
          <h3>{activePart.name}</h3>
          <p>{activePart.description}</p>
        </div>
      </div>
    </div>
  );
}

export default InstrumentParts;

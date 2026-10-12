import { Link } from 'react-router';
import InstrumentDiagram from '../instrument-familiarization/InstrumentDiagram';
import { instrumentFamiliarization } from '../../data/instrumentFamiliarization.js';

function ComparisonSummary({ instrument, returnState }) {
  const diagramType = instrumentFamiliarization[instrument.id]?.diagramType;

  return (
    <th className="comparison-summary" scope="col" aria-label={instrument.name}>
      <p className="comparison-summary__family">{instrument.familyLabel}</p>
      <h2>{instrument.name}</h2>
      {diagramType && (
        <div className="comparison-summary__illustration" aria-hidden="true">
          <InstrumentDiagram type={diagramType} instrumentName={instrument.name} />
        </div>
      )}
      <p className="comparison-summary__description">{instrument.description}</p>
      <ul className="comparison-summary__pros">
        {instrument.pros.slice(0, 2).map((pro) => <li key={pro}>{pro}</li>)}
      </ul>
      <Link className="comparison-summary__link" to={`/instruments/${instrument.id}`} state={returnState} aria-label={`View ${instrument.name}`}>
        View Instrument
      </Link>
    </th>
  );
}

export default ComparisonSummary;

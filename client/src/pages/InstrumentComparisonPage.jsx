import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import ProductLayout from '../components/ProductLayout';
import SectionLabel from '../components/SectionLabel';
import ComparisonSection from '../components/comparison/ComparisonSection';
import ComparisonSummary from '../components/comparison/ComparisonSummary';
import InstrumentSelector from '../components/comparison/InstrumentSelector';
import { instruments } from '../data/instruments.js';
import { comparisonSections, getComparisonInstrument } from '../features/comparison/comparisonConfig.js';

function initialSelection(savedIds) {
  const availableIds = instruments.map(({ id }) => id);
  const saved = Array.isArray(savedIds) ? savedIds.filter((id) => availableIds.includes(id)) : [];
  const uniqueIds = [...new Set(saved)].slice(0, 3);
  for (const id of availableIds) {
    if (uniqueIds.length >= 2) break;
    if (!uniqueIds.includes(id)) uniqueIds.push(id);
  }
  return uniqueIds;
}

function getReturnPath(value) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return null;
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin || url.pathname.replace(/\/+$/, '') === '/compare') return null;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

const detailSections = [
  {
    id: 'equipment',
    title: 'Core equipment',
    description: 'The essentials from Get Started. Bundles vary; some items may already come with your instrument.',
    rows: [{
      id: 'essentials',
      label: 'Beginner setup',
      getValue: (instrument) => (
        <div className="comparison-equipment">
          {instrument.setupGroups.map((setup) => (
            <div key={setup.id}>
              {instrument.setupGroups.length > 1 && <h3>{setup.label}</h3>}
              <ul>{setup.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      ),
    }],
  },
  {
    id: 'perspective',
    title: 'The bigger picture',
    description: 'Every instrument has something to offer. Here are the strengths and tradeoffs to keep in mind.',
    rows: [
      {
        id: 'pros',
        label: 'Pros',
        getValue: (instrument) => <ul className="comparison-list comparison-list--pros">{instrument.pros.map((pro) => <li key={pro}>{pro}</li>)}</ul>,
      },
      {
        id: 'considerations',
        label: 'Considerations',
        getValue: (instrument) => <ul className="comparison-list comparison-list--considerations">{instrument.considerations.map((item) => <li key={item}>{item}</li>)}</ul>,
      },
    ],
  },
];

// Informational only. Selection belongs to this page/history entry, not the musical journey.
function InstrumentComparisonPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedIds, setSelectedIds] = useState(() => initialSelection(location.state?.comparisonInstrumentIds));
  const headingRef = useRef(null);
  const thirdSelectorRef = useRef(null);
  const addButtonRef = useRef(null);
  const previousCountRef = useRef(selectedIds.length);
  const comparedInstruments = selectedIds.map(getComparisonInstrument).filter(Boolean);
  const returnState = { ...location.state, comparisonInstrumentIds: selectedIds };
  const hasThirdInstrument = selectedIds.length === 3;

  useEffect(() => {
    headingRef.current?.focus();
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (previousCountRef.current !== selectedIds.length) {
      if (selectedIds.length === 3) thirdSelectorRef.current?.focus();
      else addButtonRef.current?.focus();
    }
    previousCountRef.current = selectedIds.length;
  }, [selectedIds.length]);

  // Save only neutral comparison IDs in route state so Back restores these columns.
  // No credentials, browser storage, recommendations, or shared journey state are involved.
  useEffect(() => {
    const savedIds = location.state?.comparisonInstrumentIds;
    if (Array.isArray(savedIds) && savedIds.length === selectedIds.length
      && savedIds.every((id, index) => id === selectedIds[index])) return;
    navigate(`${location.pathname}${location.search}${location.hash}`, {
      replace: true,
      state: { ...location.state, comparisonInstrumentIds: selectedIds },
    });
  }, [selectedIds, location.pathname, location.search, location.hash, location.state, navigate]);

  function changeInstrument(index, instrumentId) {
    if (!instruments.some(({ id }) => id === instrumentId)) return;
    setSelectedIds((previous) => {
      if (previous.some((id, selectedIndex) => id === instrumentId && selectedIndex !== index)) return previous;
      return previous.map((id, selectedIndex) => selectedIndex === index ? instrumentId : id);
    });
  }

  function addInstrument() {
    setSelectedIds((previous) => {
      if (previous.length >= 3) return previous;
      const nextInstrument = instruments.find(({ id }) => !previous.includes(id));
      return nextInstrument ? [...previous, nextInstrument.id] : previous;
    });
  }

  function goBack() {
    const returnPath = getReturnPath(location.state?.comparisonReturnTo);
    if (returnPath && window.history.state?.idx > 0) navigate(-1);
    else navigate(returnPath ?? '/', { replace: true });
  }

  return (
    <ProductLayout showJourneyStepper={false} headerActions={<Link className="product-header__exit" to="/">Home</Link>}>
      <main className="comparison-page">
        <button className="comparison-back" type="button" onClick={goBack}><span aria-hidden="true">←</span> Back</button>
        <header className="comparison-intro">
          <SectionLabel>Side by side</SectionLabel>
          <h1 ref={headingRef} tabIndex={-1}>Compare instruments.</h1>
          <p>A little perspective for your next step. Explore the differences between two or three instruments, without changing your current choice.</p>
        </header>

        <section className="comparison-controls" aria-labelledby="comparison-selection-title">
          <div className="comparison-controls__heading">
            <h2 id="comparison-selection-title">Find your perspective.</h2>
            <span>{selectedIds.length} of 3 instruments</span>
          </div>
          <div className={`comparison-selectors${hasThirdInstrument ? ' comparison-selectors--three' : ''}`}>
            {selectedIds.map((id, index) => (
              <InstrumentSelector
                key={index}
                index={index}
                value={id}
                instruments={instruments}
                selectedIds={selectedIds}
                onChange={(instrumentId) => changeInstrument(index, instrumentId)}
                onRemove={index === 2 ? () => setSelectedIds((previous) => previous.slice(0, 2)) : undefined}
                inputRef={index === 2 ? thirdSelectorRef : undefined}
              />
            ))}
          </div>
          <div className="comparison-controls__footer">
            <button className="comparison-add" ref={addButtonRef} type="button" onClick={addInstrument} disabled={hasThirdInstrument || selectedIds.length >= instruments.length}>
              <span aria-hidden="true">+</span> Add instrument
            </button>
            <p>No rankings. No changes to your journey.</p>
          </div>
        </section>

        <p className="comparison-announcement" role="status">Comparing {comparedInstruments.map(({ name }) => name).join(', ')}.</p>
        <p className="comparison-scroll-hint" id="comparison-scroll-help">Scroll sideways to compare all columns. Keyboard: focus the comparison, then use the left and right arrow keys.</p>

        <div className={`comparison-sticky${hasThirdInstrument ? ' comparison-sticky--three' : ''}`} aria-hidden="true">
          <span>At a glance</span>
          {comparedInstruments.map((instrument) => <span key={instrument.id}>{instrument.name}</span>)}
        </div>

        <div className="comparison-scroll" role="region" aria-label="Side-by-side instrument comparison" aria-describedby="comparison-scroll-help" tabIndex={0}>
          <table className={`comparison-table${hasThirdInstrument ? ' comparison-table--three' : ''}`}>
            <caption className="comparison-table__caption">Instrument summaries, practical differences, learning experience, musical fit, lifestyle, equipment, pros and considerations.</caption>
            <colgroup><col className="comparison-table__label-column" />{comparedInstruments.map(({ id }) => <col key={id} />)}</colgroup>
            <thead>
              <tr>
                <th className="comparison-table__overview" scope="col"><span>The instruments</span><p>Different possibilities.<br />Your own starting point.</p></th>
                {comparedInstruments.map((instrument) => <ComparisonSummary key={instrument.id} instrument={instrument} returnState={returnState} />)}
              </tr>
            </thead>
            {[...comparisonSections, ...detailSections].map((section) => <ComparisonSection key={section.id} section={section} instruments={comparedInstruments} />)}
          </table>
        </div>

        <aside className="comparison-note" aria-label="About these comparisons">
          <h2>A starting point, not a verdict.</h2>
          <p>These descriptions reflect typical beginner setups, not fixed rules or personal match scores. Costs are approximate USD estimates. Support, equipment, and practice can change your experience.</p>
          <p>Drum attributes describe an acoustic kit; an electronic alternative appears under equipment. Headphone practice always depends on compatible equipment, and physical playing noise may remain.</p>
        </aside>
      </main>
    </ProductLayout>
  );
}

export default InstrumentComparisonPage;

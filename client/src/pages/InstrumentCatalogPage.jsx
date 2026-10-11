import { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import InstrumentCatalogCard from '../components/InstrumentCatalogCard';
import ProductLayout from '../components/ProductLayout';
import SectionLabel from '../components/SectionLabel';
import { instrumentCatalog } from '../data/instrumentCatalog.js';

function getReturnPath(value) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return null;
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin || url.pathname.replace(/\/+$/, '') === '/instruments') return null;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

// Informational only: no reads or writes to discovery, choice, or preparation state.
function InstrumentCatalogPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
    window.scrollTo(0, 0);
  }, []);

  function goBack() {
    const returnPath = getReturnPath(location.state?.catalogReturnTo);
    // History length/index alone cannot tell us whether the previous page was in this app.
    if (returnPath && window.history.state?.idx > 0) navigate(-1);
    else navigate(returnPath ?? '/', { replace: true });
  }

  return (
    <ProductLayout showJourneyStepper={false} headerActions={<Link className="product-header__exit" to="/">Home</Link>}>
      <main className="instrument-catalog">
        <button className="instrument-catalog__back" type="button" onClick={goBack}>Back</button>
        <header className="instrument-catalog__intro">
          <SectionLabel>Instrument catalog</SectionLabel>
          <h1 ref={headingRef} tabIndex={-1}>Meet the instruments.</h1>
          <p>A quick look at every instrument InstruMuse supports, with the advantages and tradeoffs worth knowing.</p>
          <p className="instrument-catalog__note">Just browsing. Your answers, instrument choice, and preparation checks stay unchanged.</p>
        </header>
        <section className="instrument-catalog__grid" aria-label="Supported instruments">
          {instrumentCatalog.map((instrument) => <InstrumentCatalogCard key={instrument.id} instrument={instrument} />)}
        </section>
      </main>
    </ProductLayout>
  );
}

export default InstrumentCatalogPage;

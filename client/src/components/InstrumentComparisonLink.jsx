import { Link, useLocation } from 'react-router';

// Direct visits have no return context; links inside the app preserve their origin.
function InstrumentComparisonLink({ children, ...props }) {
  const { pathname, search, hash, state } = useLocation();
  const isComparison = pathname.replace(/\/+$/, '') === '/compare';

  return (
    <Link
      {...props}
      to="/compare"
      replace={isComparison}
      aria-current={isComparison ? 'page' : undefined}
      state={isComparison ? state : { comparisonReturnTo: `${pathname}${search}${hash}` }}
    >
      {children}
    </Link>
  );
}

export default InstrumentComparisonLink;

import { Link, useLocation } from 'react-router';

// Carry return context only for app-created links; direct visits use a safe fallback.
function InstrumentCatalogLink({ children, ...props }) {
  const { pathname, search, hash, state } = useLocation();
  const isCatalog = pathname.replace(/\/+$/, '') === '/instruments';

  return (
    <Link
      {...props}
      to="/instruments"
      replace={isCatalog}
      aria-current={isCatalog ? 'page' : undefined}
      state={isCatalog ? state : { catalogReturnTo: `${pathname}${search}${hash}` }}
    >
      {children}
    </Link>
  );
}

export default InstrumentCatalogLink;

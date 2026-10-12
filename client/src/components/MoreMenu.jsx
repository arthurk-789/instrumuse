import DropdownMenu from './DropdownMenu';
import InstrumentCatalogLink from './InstrumentCatalogLink';
import InstrumentComparisonLink from './InstrumentComparisonLink';
import { useAuth } from '../features/auth/AuthContext.js';

function MoreMenu() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return null;

  return (
    <div className="more-menu">
      <DropdownMenu
        label="More"
        triggerClassName="more-menu__trigger"
        panelClassName="more-menu__panel"
        trigger={(
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="5" cy="12" r="1.75" />
            <circle cx="12" cy="12" r="1.75" />
            <circle cx="19" cy="12" r="1.75" />
          </svg>
        )}
      >
        {({ closeMenu }) => (
          <div className="dropdown-menu__group">
            <InstrumentCatalogLink className="dropdown-menu__item" role="menuitem" tabIndex={-1} onClick={closeMenu}>Instrument Catalog</InstrumentCatalogLink>
            <InstrumentComparisonLink className="dropdown-menu__item" role="menuitem" tabIndex={-1} onClick={closeMenu}>Compare Instruments</InstrumentComparisonLink>
          </div>
        )}
      </DropdownMenu>
    </div>
  );
}

export default MoreMenu;

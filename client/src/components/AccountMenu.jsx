import { Link, useNavigate } from 'react-router';
import DropdownMenu from './DropdownMenu';
import { useAuth } from '../features/auth/AuthContext.js';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';

function AccountMenu({ children }) {
  const { user, endPrototypeSession } = useAuth();
  const { resetDiscovery } = useDiscoveryJourney();
  const navigate = useNavigate();

  function logOut() {
    resetDiscovery();
    endPrototypeSession();
    navigate('/', { replace: true });
  }

  return (
    <DropdownMenu
      label="Account menu"
      trigger={children}
      triggerClassName="account-link"
      panelClassName="account-menu-panel"
      header={<div className="account-menu__user"><p title={user.email}>{user.email}</p></div>}
    >
      {({ closeMenu }) => (
        <>
          <div className="account-menu__group" role="group" aria-label="Account actions">
            <button className="account-menu__item" type="button" role="menuitem" tabIndex={-1} aria-disabled="true" title="Account settings are coming soon">
              Account Settings <span className="account-menu__soon">Soon</span>
            </button>
            <Link className="account-menu__item" to="/progress" role="menuitem" tabIndex={-1} onClick={closeMenu}>My Progress</Link>
          </div>
          <div className="account-menu__group account-menu__group--logout" role="group" aria-label="Session actions">
            <button className="account-menu__item" type="button" role="menuitem" tabIndex={-1} onClick={() => { closeMenu(); logOut(); }}>Log Out</button>
          </div>
        </>
      )}
    </DropdownMenu>
  );
}

export default AccountMenu;

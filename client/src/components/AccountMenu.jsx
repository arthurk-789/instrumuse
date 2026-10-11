import { useEffect, useId, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import InstrumentCatalogLink from './InstrumentCatalogLink';
import { useAuth } from '../features/auth/AuthContext.js';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';

function AccountMenu({ children }) {
  const { user, endPrototypeSession } = useAuth();
  const { resetDiscovery } = useDiscoveryJourney();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const triggerId = useId();
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const initialFocusRef = useRef('first');

  useEffect(() => {
    if (!isOpen) return undefined;

    const items = menuRef.current.querySelectorAll('[role="menuitem"]');
    const initialItem = initialFocusRef.current === 'last' ? items[items.length - 1] : items[0];
    initialItem?.focus();

    function dismissOutside(event) {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    }

    function dismissOnEscape(event) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [isOpen]);

  function handleTriggerKeyDown(event) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    initialFocusRef.current = event.key === 'ArrowUp' ? 'last' : 'first';
    if (isOpen) {
      const items = menuRef.current.querySelectorAll('[role="menuitem"]');
      (event.key === 'ArrowUp' ? items[items.length - 1] : items[0])?.focus();
      return;
    }
    setIsOpen(true);
  }

  function handleMenuKeyDown(event) {
    // Let Tab move focus normally; the outside-focus listener then dismisses the menu.
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const items = Array.from(menuRef.current.querySelectorAll('[role="menuitem"]'));
    const currentIndex = items.indexOf(document.activeElement);
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
        : (currentIndex + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[nextIndex]?.focus();
  }

  function logOut() {
    setIsOpen(false);
    resetDiscovery();
    endPrototypeSession();
    navigate('/', { replace: true });
  }

  return (
    <div className="account-menu-container" ref={containerRef}>
      <button
        className={`account-link${isOpen ? ' is-current' : ''}`}
        id={triggerId}
        ref={triggerRef}
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => { initialFocusRef.current = 'first'; setIsOpen((previous) => !previous); }}
        onKeyDown={handleTriggerKeyDown}
      >
        {children}
      </button>

      {isOpen && (
        <div className="account-menu-panel">
          <div className="account-menu__user"><p title={user.email}>{user.email}</p></div>
          <div id={menuId} ref={menuRef} role="menu" aria-labelledby={triggerId} onKeyDown={handleMenuKeyDown}>
            <div className="account-menu__group" role="group" aria-label="Account actions">
              <button className="account-menu__item" type="button" role="menuitem" tabIndex={-1} aria-disabled="true" title="Account settings are coming soon">
                Account Settings <span className="account-menu__soon">Soon</span>
              </button>
              <Link className="account-menu__item" to="/progress" role="menuitem" tabIndex={-1} onClick={() => setIsOpen(false)}>My Progress</Link>
              <InstrumentCatalogLink className="account-menu__item" role="menuitem" tabIndex={-1} onClick={() => setIsOpen(false)}>Instrument Catalog</InstrumentCatalogLink>
            </div>
            <div className="account-menu__group account-menu__group--logout" role="group" aria-label="Session actions">
              <button className="account-menu__item" type="button" role="menuitem" tabIndex={-1} onClick={logOut}>Log Out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccountMenu;

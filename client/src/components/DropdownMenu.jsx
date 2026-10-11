import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router';

function DropdownMenuController({ label, trigger, triggerClassName = '', panelClassName = '', children, header }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const triggerId = useId();
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const initialFocusRef = useRef('first');

  function getMenuItems() {
    return Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]:not([disabled])') ?? []);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return undefined;

    const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]:not([disabled])') ?? []);
    const initialItem = initialFocusRef.current === 'last' ? items[items.length - 1] : items[0];
    initialItem?.focus();

    function dismissOutside(event) {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
    };
  }, [isOpen]);

  function handleTriggerKeyDown(event) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    initialFocusRef.current = event.key === 'ArrowUp' ? 'last' : 'first';
    if (isOpen) {
      const items = getMenuItems();
      (event.key === 'ArrowUp' ? items[items.length - 1] : items[0])?.focus();
      return;
    }
    setIsOpen(true);
  }

  function handleMenuKeyDown(event) {
    // Tab remains native; moving focus outside dismisses the menu without trapping focus.
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const items = getMenuItems();
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement);
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
        : currentIndex === -1 ? (event.key === 'ArrowDown' ? 0 : items.length - 1)
          : (currentIndex + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[nextIndex].focus();
  }

  function handleContainerKeyDown(event) {
    if (!isOpen || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    closeMenu();
    triggerRef.current?.focus();
  }

  return (
    <div className="dropdown-menu-container" ref={containerRef} onKeyDown={handleContainerKeyDown}>
      <button
        className={`${triggerClassName}${isOpen ? ' is-current' : ''}`}
        id={triggerId}
        ref={triggerRef}
        type="button"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => { initialFocusRef.current = 'first'; setIsOpen((previous) => !previous); }}
        onKeyDown={handleTriggerKeyDown}
      >
        {trigger}
      </button>

      {isOpen && (
        <div className={panelClassName}>
          {header}
          <div id={menuId} ref={menuRef} role="menu" aria-labelledby={triggerId} onKeyDown={handleMenuKeyDown}>
            {children({ closeMenu })}
          </div>
        </div>
      )}
    </div>
  );
}

function DropdownMenu(props) {
  const location = useLocation();

  // A new route gets a closed menu without a state update inside an effect.
  return <DropdownMenuController key={location.key} {...props} />;
}

export default DropdownMenu;

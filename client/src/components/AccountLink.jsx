import { Link, useLocation } from 'react-router';
import { useAuth } from '../features/auth/AuthContext.js';
import AccountMenu from './AccountMenu';

function AccountLink() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const isAccountPage = location.pathname === '/account';
  const icon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );

  // Remount on navigation so an open menu never carries over to another page.
  if (isAuthenticated) return <AccountMenu key={location.key}>{icon}</AccountMenu>;

  return (
    <Link className={`account-link${isAccountPage ? ' is-current' : ''}`} to="/account" aria-label="Sign up or log in" aria-current={isAccountPage ? 'page' : undefined} title="Account">
      {icon}
    </Link>
  );
}

export default AccountLink;

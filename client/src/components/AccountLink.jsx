import { Link, useLocation } from 'react-router';

function AccountLink() {
  const location = useLocation();
  const isAccountPage = location.pathname === '/account';
  const icon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );

  return (
    <Link className={`account-link${isAccountPage ? ' is-current' : ''}`} to="/account" aria-label="Sign up or log in" aria-current={isAccountPage ? 'page' : undefined} title="Account">
      {icon}
    </Link>
  );
}

export default AccountLink;

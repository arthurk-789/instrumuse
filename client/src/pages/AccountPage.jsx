import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import ProductLayout from '../components/ProductLayout';
import SectionLabel from '../components/SectionLabel';
import { useAuth } from '../features/auth/AuthContext.js';
import { validateAccountForm } from '../features/auth/validateAccountForm.js';
import { useDiscoveryJourney } from '../features/discovery/DiscoveryJourneyContext.js';

const emptyForm = { email: '', password: '', confirmPassword: '' };

function AccountPage() {
  const navigate = useNavigate();
  const { startPrototypeSession } = useAuth();
  const { resetDiscovery } = useDiscoveryJourney();
  const [mode, setMode] = useState('signup');
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const headingRef = useRef(null);
  const isSignup = mode === 'signup';
  const validationErrors = validateAccountForm(form, mode);
  const errors = Object.fromEntries(Object.entries(validationErrors).filter(([field]) => touched[field]));

  useEffect(() => { headingRef.current?.focus(); }, []);

  function switchMode(nextMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    setForm((previous) => ({ ...previous, password: '', confirmPassword: '' }));
    setTouched({});
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function markTouched(event) {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateAccountForm(form, mode);
    setTouched({ email: true, password: true, confirmPassword: isSignup });

    if (Object.keys(nextErrors).length > 0) {
      event.currentTarget.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    // Nothing is sent, persisted, or verified. Only the validated email enters the in-memory session.
    const email = form.email.trim();
    setForm(emptyForm);
    setTouched({});
    resetDiscovery();
    startPrototypeSession(email);
    navigate('/discovery', { replace: true });
  }

  return (
    <ProductLayout
      showJourneyStepper={false}
      headerActions={<Link className="product-header__exit" to="/">Home</Link>}
    >
      <main className="account-page__main">
        <div className="account-page__intro">
          <SectionLabel>Your account</SectionLabel>
          <h1 ref={headingRef} tabIndex={-1}>Your music journey, in one place.</h1>
          <p>Continue with a temporary demo session. No account is created or verified. Your email stays in memory until logout or refresh; passwords are never sent or saved.</p>
        </div>

        <section className="account-card" aria-labelledby="account-form-title">
          <div className="account-mode-switch" role="group" aria-label="Account form">
            <button className={`account-mode-switch__button${isSignup ? ' is-active' : ''}`} type="button" aria-pressed={isSignup} onClick={() => switchMode('signup')}>Sign Up</button>
            <button className={`account-mode-switch__button${!isSignup ? ' is-active' : ''}`} type="button" aria-pressed={!isSignup} onClick={() => switchMode('login')}>Log In</button>
          </div>

          <div className="account-card__heading">
            <h2 id="account-form-title">{isSignup ? 'Create your account' : 'Log in to InstruMuse'}</h2>
            <p>{isSignup ? 'Start with a few details, then discover your fit.' : 'Any valid email and non-empty password can continue in this demo.'}</p>
          </div>

          <form className="account-form" onSubmit={handleSubmit} noValidate>
            <div className="account-form__field">
              <label htmlFor="account-email">Email</label>
              <input id="account-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={updateField} onBlur={markTouched} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'account-email-error' : undefined} required />
              {errors.email && <p className="account-form__error" id="account-email-error" role="alert">{errors.email}</p>}
            </div>
            <div className="account-form__field">
              <label htmlFor="account-password">Password</label>
              <input id="account-password" name="password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={form.password} onChange={updateField} onBlur={markTouched} minLength={isSignup ? 8 : undefined} aria-invalid={Boolean(errors.password)} aria-describedby={[isSignup && 'account-password-hint', errors.password && 'account-password-error'].filter(Boolean).join(' ') || undefined} required />
              {isSignup && <p className="account-form__hint" id="account-password-hint">Use at least 8 characters.</p>}
              {errors.password && <p className="account-form__error" id="account-password-error" role="alert">{errors.password}</p>}
            </div>
            {isSignup && (
              <div className="account-form__field">
                <label htmlFor="account-confirm-password">Confirm Password</label>
                <input id="account-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" value={form.confirmPassword} onChange={updateField} onBlur={markTouched} aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? 'account-confirm-password-error' : undefined} required />
                {errors.confirmPassword && <p className="account-form__error" id="account-confirm-password-error" role="alert">{errors.confirmPassword}</p>}
              </div>
            )}

            <button className="button button--primary account-form__submit" type="submit">{isSignup ? 'Create Account' : 'Log In'}</button>
          </form>

          <p className="account-card__switch-copy">
            {isSignup ? 'Already have an account?' : 'New to InstruMuse?'}{' '}
            <button type="button" onClick={() => switchMode(isSignup ? 'login' : 'signup')}>{isSignup ? 'Log In' : 'Sign Up'}</button>
          </p>
        </section>
      </main>
    </ProductLayout>
  );
}

export default AccountPage;

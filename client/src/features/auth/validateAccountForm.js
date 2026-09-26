// UX validation only. Real authentication must also validate inputs server-side.
export function validateAccountForm(form, mode) {
  const errors = {};

  if (!form.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address, like you@example.com.';
  }

  if (!form.password.trim()) {
    errors.password = 'Enter a password.';
  } else if (mode === 'signup' && form.password.length < 8) {
    errors.password = 'Use a password with at least 8 characters.';
  }

  if (mode === 'signup') {
    if (!form.confirmPassword) {
      errors.confirmPassword = 'Confirm your password.';
    } else if (form.confirmPassword !== form.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }
  }

  return errors;
}

import { useState } from 'react';
import { AuthContext } from './AuthContext.js';

function AuthProvider({ children }) {
  // In-memory UI state only: refreshing ends the session. Retain only the validated email, never passwords.
  // TODO: Replace with Supabase Auth and enforce authentication/authorization on the backend.
  // A frontend boolean and route guard do not provide real security or verify an account.
  const [session, setSession] = useState({ isAuthenticated: false, user: null });

  function startPrototypeSession(email) {
    setSession({ isAuthenticated: true, user: { email } });
  }

  // Logout clears the temporary profile and ends the UI session together.
  function endPrototypeSession() {
    setSession({ isAuthenticated: false, user: null });
  }

  return (
    <AuthContext.Provider value={{ ...session, startPrototypeSession, endPrototypeSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;

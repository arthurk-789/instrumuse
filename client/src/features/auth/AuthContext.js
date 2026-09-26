import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('Auth must be used inside its provider.');
  return auth;
}

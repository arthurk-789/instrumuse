import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../features/auth/AuthContext.js';

function SignedOutRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/discovery" replace /> : <Outlet />;
}

export default SignedOutRoute;

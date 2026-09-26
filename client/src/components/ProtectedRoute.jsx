import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../features/auth/AuthContext.js';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/account" replace />;
}

export default ProtectedRoute;

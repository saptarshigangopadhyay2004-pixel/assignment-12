import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../features/auth/authSlice';

export default function ProtectedRoute({ children }) {
  const authed = useSelector(selectIsAuthenticated);
  const location = useLocation();
  return authed ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

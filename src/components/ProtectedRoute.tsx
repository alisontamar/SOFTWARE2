
import { Navigate, Outlet } from 'react-router-dom';

export const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem('mi_token_de_acceso'); 

  if (!isAuthenticated) {

    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
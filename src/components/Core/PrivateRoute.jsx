import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const PrivateRoute = ({ children, redirectTo = '/' }) => {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return <div>Loading...</div>; // пізніше замінимо на компонент Loader
  }

  return user ? children : <Navigate to={redirectTo} replace />;
};

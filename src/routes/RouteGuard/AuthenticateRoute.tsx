import { Suspense, type PropsWithChildren } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';
import SectionLoader from '@/stories/Common/Loader/Spinner';
import { useAuthState } from '@/hooks/useAuthState';
import { useRoleBasedRouting } from '@/hooks/useRoleBasedRouting';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import { UserRole, UserRoleToSlug } from '@/api/types';

const AuthenticateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  const { isAuthenticated } = useAuthState();
  const location = useLocation();
  const { isRouteAccessible, getDefaultRoute } = useRoleBasedRouting();
  const { role } = useSelector(currentUser);

  if (!isAuthenticated) {
    if (role === UserRoleToSlug[UserRole.CLIENT]) {
      return <Navigate to={ROUTES.LOGIN.path} replace />;
    } else if (role === UserRoleToSlug[UserRole.THERAPIST]) {
      return <Navigate to={ROUTES.THERAPIST_LOGIN.path} replace />;
    } else if (role === UserRoleToSlug[UserRole.ADMIN]) {
      return <Navigate to={ROUTES.ADMIN_LOGIN.path} replace />;
    }
    return <Navigate to={ROUTES.LOGIN.path} replace />;
  }

  // Check if current route is accessible for user's role
  if (!isRouteAccessible(location.pathname)) {
    // Redirect to user's default route if they don't have access to current route
    return <Navigate to={getDefaultRoute()} replace />;
  }

  return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
};

export default AuthenticateRoute;

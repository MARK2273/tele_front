import { type PropsWithChildren, Suspense } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';
import SectionLoader from '@/stories/Common/Loader/Spinner';
import { useAuthState } from '@/hooks/useAuthState';

export const UnAuthenticateRoute: React.FC<PropsWithChildren> = ({
  children,
}) => {
  const { isAuthenticated } = useAuthState();

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD.path} replace />;
  }

  return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
};

export default UnAuthenticateRoute;

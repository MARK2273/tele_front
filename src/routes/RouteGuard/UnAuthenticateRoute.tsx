import { type PropsWithChildren, Suspense } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';
import SectionLoader from '@/stories/Common/Loader/Spinner';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';

export const UnAuthenticateRoute: React.FC<PropsWithChildren> = ({
  children,
}) => {
  //   const user = useSelector(currentUser);
  //  const isAuthenticated = !!user.id && user.accessToken


  // if (!isAuthenticated) {
  //   return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
  // }

  return <Navigate to={ROUTES.DASHBOARD.path} />;
};

export default UnAuthenticateRoute;

import { Suspense, type PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';
import SectionLoader from '@/stories/Common/Loader/Spinner';
import { currentUser } from '@/redux/ducks/user';
import { useSelector } from 'react-redux';


const AuthenticateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  //  const user = useSelector(currentUser);
  //  const isAuthenticated = !!user.id && user.accessToken

  // if (!isAuthenticated) {
  //   return <Navigate to={ROUTES.LOGIN.path} />;
  // }

  return <Suspense fallback={<SectionLoader />}>{children}</Suspense>;
};

export default AuthenticateRoute;

import { useLocation } from 'react-router-dom';
import Signin from './Signin';
import { ROUTES } from '@/constants/routePath';
import Register from './Register';
import ForgotPassword from '@/features/login/components/RightContent/ForgotPassword';
import ResetPassword from '@/features/login/components/RightContent/ResetPassword';
import PasswordChanged from '@/features/login/components/RightContent/PasswordChanged';
import Verification from '@/features/login/components/RightContent/Verification';

export const RightContent = () => {
  const location = useLocation();
  const isLogin = location.pathname === ROUTES.THERAPIST_LOGIN.path;
  const isRegister = location.pathname === ROUTES.THERAPIST_REGISTER.path;
  const isForgot = location.pathname === ROUTES.THERAPIST_FORGOT.path;
  const isResetPassword =
    location.pathname === ROUTES.THERAPIST_RESET_PASSWORD.path;
  const isVerification =
    location.pathname === ROUTES.THERAPIST_VERIFICATION.path;
  const isPasswordChanged =
    location.pathname === ROUTES.THERAPIST_PASSWORD_CHANGED.path;
  return (
    <div className="max-w-438px w-full mx-auto">
      {isLogin && <Signin />}
      {isRegister && <Register />}
      {isForgot && <ForgotPassword />}
      {isResetPassword && <ResetPassword />}
      {isPasswordChanged && <PasswordChanged />}
      {isVerification && <Verification />}
    </div>
  );
};

export default RightContent;

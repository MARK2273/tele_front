import { useLocation } from 'react-router-dom';
import Signin from './Signin';
import { ROUTES } from '@/constants/routePath';
import ForgotPassword from '@/features/login/components/RightContent/ForgotPassword';
import ResetPassword from '@/features/login/components/RightContent/ResetPassword';
import PasswordChanged from '@/features/login/components/RightContent/PasswordChanged';
import Verification from '@/features/login/components/RightContent/Verification';

export const RightContent = () => {
    const location = useLocation();
    const isLogin = location.pathname === ROUTES.ADMIN_LOGIN.path;
    const isForgot = location.pathname === ROUTES.ADMIN_FORGOT.path;
    const isResetPassword =
        location.pathname === ROUTES.ADMIN_RESET_PASSWORD.path;
    const isVerification =
        location.pathname === ROUTES.ADMIN_VERIFICATION.path;
    const isPasswordChanged =
        location.pathname === ROUTES.ADMIN_PASSWORD_CHANGED.path;
    return (
        <div className="max-w-498px w-full mx-auto p-30px shadow-dropdown rounded-20px">
            {isLogin && <Signin />}
            {isForgot && <ForgotPassword />}
            {isResetPassword && <ResetPassword />}
            {isPasswordChanged && <PasswordChanged />}
            {isVerification && <Verification />}
        </div>
    );
}

export default RightContent
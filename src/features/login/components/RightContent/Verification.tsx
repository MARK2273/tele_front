import { useCallback, useEffect, useState, useMemo } from 'react';
import { Button, Icon } from '@/stories/Common';
import Otp from '@/stories/Common/Otp/Otp';
import { useLocation, useNavigate } from 'react-router-dom';
import { useResendOtp, useVerifyForgotPasswordOtp, useVerifyOtp } from '@/api/auth';
import { useDispatch } from 'react-redux';
import { tokenStorage } from '@/api/utils/tokenStorage';
import { setUser } from '@/redux/ducks/user';
import { ROUTES } from '@/constants/routePath';
import { showToast } from '@/helper';
import type { AxiosError } from 'axios';
import type { ErrorResponse } from '../../types';


const OTP_LENGTH = 6;
const RESEND_COOL_DOWN = 60;

interface LocationState {
  key: string;
  token: string;
  email: string;
}

const Verification = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation() as { state: LocationState };

  const { mutateAsync: resendOtpMutation, isPending: isResendOtpLoading } = useResendOtp();
  const { mutateAsync: verifyOtpMutation, isPending: isVerifyOtpLoading } = useVerifyOtp();
  const { mutateAsync: verifyForgotPasswordOtpMutation, isPending: isVerifyForgotPasswordLoading } = useVerifyForgotPasswordOtp();

  const [otpValue, setOtpValue] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);


  const canResend = timeLeft <= 0;
  const isLoading = isVerifyOtpLoading || isVerifyForgotPasswordLoading;
  const isForgotPassword = state?.key === 'FORGOT_PASSWORD';
  const isRegister = state?.key === 'REGISTER';

  const maskedEmail = () => {
    if (!state?.email) return '';
    return state.email.replace(/(.)(.*)(.@)/, (_, first: string, middle: string, at: string) =>
      first + '*'.repeat(middle.length) + at
    );
  }


  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }


  const handleVerifyOtp = async (): Promise<void> => {
    if (!state?.token || !otpValue) return;

    try {
      const response = await verifyOtpMutation({
        otp: otpValue,
        token: state.token
      });

      const { success, data } = response;

      if (success && data && !isRegister) {
        const { token: accessToken, refreshToken, user } = data;

        tokenStorage.setTokens({ accessToken, refreshToken });
        dispatch(setUser({
          ...user,
          accessToken,
          refreshToken,
        }));

        navigate(ROUTES.DASHBOARD.path);
        showToast('Email verified successfully!');
      } else {
        navigate(ROUTES.LOGIN.path);
        if (success) {
          showToast('Email verified successfully!');
        }
      }
    } catch (error) {
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
    }
  }


  const handleVerifyForgotPasswordOtp = async (): Promise<void> => {
    if (!state?.token || !otpValue) return;

    try {
      const response = await verifyForgotPasswordOtpMutation({
        token: state.token,
        otp: otpValue
      });

      const { success, data } = response;

      if (success && data) {
        navigate(ROUTES.RESETPASSWORD.path, { state: data });
      }
    } catch (error) {
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
    }
  }


  const handleVerifyCode = () => {
    if (otpValue.length !== OTP_LENGTH) return;

    if (isForgotPassword) {
      handleVerifyForgotPasswordOtp();
    } else {
      handleVerifyOtp();
    }
  }


  const handleResendOtp = useCallback(async (): Promise<void> => {
    if (!canResend || isResendOtpLoading || !state?.token) return;

    try {
      const response = await resendOtpMutation({ token: state.token });

      if (response.success) {
        setTimeLeft(RESEND_COOL_DOWN);
        setOtpValue('')
        showToast('OTP resent to your email. Please check and verify.');
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      showToast(error as AxiosError<ErrorResponse>, 'ERROR');
    }
  }, [canResend, isResendOtpLoading, state?.token, resendOtpMutation]);


  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);


  if (!state?.token || !state?.email) {
    navigate(ROUTES.LOGIN.path);
    return null;
  }

  return (
    <>
      <div className="flex flex-col gap-30px">
        <Icon name="logo-secondary" />

        <div className="flex flex-col gap-2.5">
          <h4 className="text-2xl font-bold text-blackdark">
            Two-step Authentication
          </h4>
          <p className="text-base font-normal text-primarygray">
            Please enter the OTP to verify your account. A code has been sent to{' '}
            <span className="font-medium">{maskedEmail()}</span>
          </p>
        </div>

        <Otp
          length={OTP_LENGTH}
          isValid={true}
          setValue={setOtpValue}
          value={otpValue}
        />

        <div className="flex flex-col gap-4">
          <Button
            variant="filled"
            title="Verify Code"
            isLoading={isLoading}
            isDisabled={isLoading || otpValue.length !== OTP_LENGTH}
            className="w-full rounded-10px !font-bold !leading-5"
            onClick={handleVerifyCode}
          />
        </div>
      </div>

      <p className="text-center mt-6 text-blackdark text-sm font-normal">
        Didn't receive the code?{' '}
        {canResend ? (
          <button
            onClick={handleResendOtp}
            disabled={isResendOtpLoading}
            className="font-bold cursor-pointer text-primary hover:text-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isResendOtpLoading ? 'Sending...' : 'Resend Code'}
          </button>
        ) : (
          <span className="font-semibold text-gray-500">
            Resend in {formatTime(timeLeft)}
          </span>
        )}
      </p>
    </>
  );
};

export default Verification;
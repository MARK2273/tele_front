import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLogin, useLogout, useRegister, useResendOtp, useVerifyOTP } from '@/api/auth';
import { tokenStorage } from '@/api/utils/tokenStorage';
import type { RegisterCredentials, LoginCredentials } from '@/api/types';
import { setUser, clearUser, currentUser } from '@/redux/ducks/user';
import { toast } from 'react-toastify';
import { ROUTES } from '@/constants/routePath';
import { useNavigate } from 'react-router-dom';
import { type AxiosError } from 'axios';
import type { ErrorResponse, OTPRequest, OTPResponse } from '../types';
import { showError } from '@/helper';





export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(currentUser);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const {
    mutateAsync: loginMutation,
    isPending: isLoginLoading,
    error: loginError,
  } = useLogin();

  const {
    mutateAsync: registerMutation,
    isPending: isRegisterLoading,
    error: registerError,
    reset: resetRegister,
  } = useRegister();

  const { mutate: logoutMutation, isPending: isLogoutLoading } = useLogout();

  const {
    mutateAsync: verifyOtpMutation,
    isPending: isVerifiingOtp,
    error: verifyOtpError,
  } = useVerifyOTP();



  // Auth action functions
  const login = async (credentials: LoginCredentials): Promise<void> => {
    try {
      const response = await loginMutation(credentials);
      const { success, data, message } = response;

      if (success && data) {
        const { email_verified } = data;

        if (email_verified) {
          tokenStorage.setTokens({
            accessToken: data.token,
            refreshToken: data?.refreshToken || '',
          });

          dispatch(
            setUser({
              ...data,
              accessToken: data.token,
              refreshToken: data?.refreshToken || '',
            })
          );

          navigate(ROUTES.DASHBOARD.path);
          setError(null);
        } else {
          toast.success("A verification OTP has been sent to your registered email address.");
          navigate(ROUTES.VERIFICATION.path, {
            state: { email: credentials.email, token: data?.token },
          });
        }
      } else {
        setError(message || 'Login failed');
      }
    } catch (error: unknown) {

      showError(error as AxiosError<ErrorResponse>);

    }
  };

  const register = async (credentials: RegisterCredentials): Promise<void> => {
    try {
      setError(null);
      const response = await registerMutation(credentials);
      const { success, data, message } = response;

      if (success && data) {
        toast.success("A verification OTP has been sent to your registered email address.");
        navigate(ROUTES.VERIFICATION.path, {
          state: {
            email: credentials.email,
            token: data.token
          }
        });
        setError(null);
      } else {
        setError(message || 'Registration failed');
      }
    } catch (error) {
      showError(error as AxiosError<ErrorResponse>);

      console.error('Register error in useAuth:', error);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      const response = await logoutMutation();

      dispatch(
        clearUser({
          isRedirect: false,
          isForceClear: true,
        })
      );
      tokenStorage.clearTokens();
      setError(null);
    } catch (error) {
      showError(error as AxiosError<ErrorResponse>);

      dispatch(clearUser({
        isRedirect: false,
        isForceClear: true
      }));
      tokenStorage.clearTokens();
    }

  };

  const verifyUserOtp = async (otpData: OTPRequest): Promise<OTPResponse | void> => {
    try {
      const response = await verifyOtpMutation(otpData);
      const { success, data, message } = response;

      if (success && data) {
        const { token: accessToken, refreshToken } = data;
        tokenStorage.setTokens({ accessToken, refreshToken });
        dispatch(setUser({
          ...data.user,
          accessToken: accessToken,
          refreshToken,
        }));
        navigate(ROUTES.DASHBOARD.path);
        setError(null);
        toast.success('Email verified successfully!');
      } else {
        setError(message || 'OTP verification failed');
      }
    } catch (error: any) {
      showError(error as AxiosError<ErrorResponse>);

      console.error('OTP verification error in useAuth:', error);
      setError(error?.message || 'Something went wrong during OTP verification');
      throw error;
    }
  };



  const clearError = (): void => {
    resetRegister();
    setError(null);
  };

  // Computed values
  const combinedError = error || loginError || registerError || verifyOtpError || null;
  const isAuthenticated = Boolean(user?.accessToken && user?.id);

  return {
    // Global auth state
    user,
    isAuthenticated,
    error: combinedError,

    // Actions
    login,
    register,
    logout,
    verifyOtp: verifyUserOtp,

    // Loading states
    isLoginLoading,
    isRegisterLoading,
    isLogoutLoading,
    isVerifiingOtp,

    // Specific error states
    loginError: loginError || null,
    registerError: registerError || null,
    verifyOtpError: verifyOtpError || null,

    // Utilities
    clearError,
  };
};
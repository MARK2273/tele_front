import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLogin, useLogout, useRegister, useVerifyOTP } from '@/api/auth';
import { tokenStorage } from '@/api/utils/tokenStorage';
import type { RegisterCredentials } from '@/api/types';
import { setUser, clearUser, currentUser } from '@/redux/ducks/user';
import type { LoginCredentials } from '../types';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';

export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(currentUser);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  // const {
  //   mutateAsync: loginMutation,
  //   isPending: isLoginLoading,
  //   error: loginError,
  //   reset: resetLogin,
  // } = useLogin({
  //   onSuccess: (response: any, requestVariables) => {
  //     const { success, data, message } = response;
  //     if (success && data) {
  //       const { email_verified } = data;

  //       if (email_verified) {
  //         // Save tokens securely
  //         tokenStorage.setTokens({
  //           accessToken: data.token,
  //           refreshToken: data?.refreshToken || '',
  //         });
  //         // Set user in global state
  //         dispatch(
  //           setUser({
  //             ...data,
  //             accessToken: data.token,
  //             refreshToken: data?.refreshToken || '',
  //           })
  //         );
  //         navigate(ROUTES.DASHBOARD.path);
  //         setError(null);
  //       } else {
  //         navigate(ROUTES.VERIFICATION.path, {
  //           state: { email: requestVariables.email, token: data?.token },
  //         });
  //       }
  //     } else {
  //       setError(message || 'Login failed');
  //     }
  //   },
  // });

  const {
    mutateAsync: loginMutation,
    isPending: isLoginLoading,
    error: loginError,
  } = useLogin();



  ///
  const {
    mutateAsync: registerMutation,
    isPending: isRegisterLoading,
    error: registerError,
    reset: resetRegister,
  } = useRegister({
    onSuccess: (response: any, requestVariables) => {
      const { success, data } = response;
      if (success && data) {
        navigate(ROUTES.VERIFICATION.path, {
          state: { email: requestVariables.email, token: data?.token },
        });
      }
    },
  });

  const { mutate: logoutMutation, isPending: isLogoutLoading } = useLogout({
    onSuccess: () => {
      dispatch(
        clearUser({
          isRedirect: false,
          isForceClear: true,
        })
      );
      tokenStorage.clearTokens();
      setError(null);
    },
  });

  const {
    mutateAsync: verifyOtp,
    isPending: isverifiingOtp,
    error: verifyOtpError,
  } = useVerifyOTP({
    onSuccess: (response: any) => {
      const { success, data, message } = response;
      if (success && data) {
        const { token: accessToken, refreshToken } = data;
        tokenStorage.setTokens({ accessToken, refreshToken });
        dispatch(
          setUser({
            ...data,
            accessToken: data.token,
            refreshToken,
          })
        );
        navigate(ROUTES.DASHBOARD.path);
        setError(null);
      } else {
        setError(message || 'OTP verification failed');
      }
    },
    onError: (error) => {
      console.log(error, verifyOtp);
      return error.status;
    },
  });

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
          navigate(ROUTES.VERIFICATION.path, {
            state: { email: credentials.email, token: data?.token },
          });
        }
      } else {
        setError(message || 'Login failed');
      }
    } catch (error: any) {
      setError(error?.message || 'Something went wrong during login');
    }
  };

  const register = async (credentials: RegisterCredentials): Promise<void> => {
    await registerMutation(credentials);
  };

  const logout = (): void => {
    logoutMutation();
  };

  const clearError = (): void => {
    // resetLogin();
    resetRegister();
    setError(null);
  };

  // Computed values
  const combinedError = error || loginError || registerError || null;
  const isAuthenticated = user.accessToken && user.id;

  return {
    // Global auth state
    user,
    isAuthenticated,
    error: combinedError,

    // Actions
    login,
    register,
    logout,
    verifyOtp,

    // Loading states
    isLoginLoading,
    isRegisterLoading,
    isLogoutLoading,
    isverifiingOtp,

    // Specific error states
    loginError: loginError || null,
    registerError: registerError || null,
    verifyOtpError: verifyOtpError || null,

    // Utilities
    clearError,
  };
};

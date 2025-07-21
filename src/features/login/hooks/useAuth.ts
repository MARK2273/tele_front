import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  useLogin,
  useLogout,
  useRegister
} from '@/api/auth';
import { tokenStorage } from '@/api/utils/tokenStorage';
import type { RegisterCredentials } from '@/api/types';
import { setUser, clearUser, currentUser } from '@/redux/ducks/user';
import type { AuthResponse, LoginCredentials } from '../types';


export const useAuth = () => {
  const dispatch = useDispatch();
  const  user =useSelector(currentUser)
  const [error, setError] = useState<string | null>(null);

  const {
    mutateAsync: loginMutation,
    isPending: isLoginLoading,
    error: loginError,
    reset: resetLogin
  } = useLogin({
    onSuccess: (data: AuthResponse) => {
      tokenStorage.setTokens(data.tokens);
      dispatch(setUser({
        ...data.user,
        accessToken: data.tokens.accessToken,
        refreshToken: data.tokens.refreshToken,
      }));
      setError(null);
    },
  });

  const {
    mutateAsync: registerMutation,
    isPending: isRegisterLoading,
    error: registerError,
    reset: resetRegister
  } = useRegister({
    onSuccess: (data: AuthResponse) => {
      tokenStorage.setTokens({ ...data.tokens });
      dispatch(setUser({
        ...data.user,
        accessToken: data.tokens.accessToken,
        refreshToken: data.tokens.refreshToken,
      }));
      setError(null);
    },
  });

  const {
    mutate: logoutMutation,
    isPending: isLogoutLoading
  } = useLogout({
    onSuccess: () => {
      dispatch(clearUser({
        isRedirect: false,
        isForceClear: true
      }));
      tokenStorage.clearTokens();
      setError(null);
    },
  });

  // Auth action functions
  const login = async (credentials: LoginCredentials): Promise<void> => {
    await loginMutation(credentials);
  };

  const register = async (credentials: RegisterCredentials): Promise<void> => {
    await registerMutation(credentials);
  };

  const logout = (): void => {
    logoutMutation();
  };

  const clearError = (): void => {
    resetLogin();
    resetRegister();
    setError(null);
  };

  // Computed values
  const combinedError = error  || loginError || registerError || null;
  const isAuthenticated = user.accessToken && user.id

  return {
    // Global auth state
    user,
    isAuthenticated,
    error: combinedError,

    // Actions
    login,
    register,
    logout,
   

    // Loading states
    isLoginLoading,
    isRegisterLoading,
    isLogoutLoading,
   

    // Specific error states
    loginError: loginError || null,
    registerError: registerError || null,
  

    // Utilities
    clearError,
  };
};
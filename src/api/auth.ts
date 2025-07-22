import { useMutation, useQuery } from '.';
import { useQueryClient, type UseMutationOptions } from '@tanstack/react-query';
import { authService } from './service/auth.service';
import { tokenStorage } from './utils/tokenStorage';
import { jwtUtils } from './utils/jwtUtlis';
import { userQueryKey } from './common/auth.queryKey';
import type { AxiosError, AxiosResponse } from 'axios';
import type { AuthResponse, LoginCredentials, RefreshTokenResponse, RegisterCredentials } from './types';
import type { registerResponse } from '@/features/login';
import { ROUTES } from '@/constants/routePath';



// For current user
export const useCurrentUser = () => {
  return useQuery({
    queryKey: userQueryKey.getUserkey(),
    queryFn: authService.getCurrentUser,
    enabled: !!tokenStorage.getAccessToken() && !jwtUtils.isTokenExpired(tokenStorage.getAccessToken()!),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: (failureCount, error: AxiosError) => {
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        return false;
      }
      return failureCount < 2;
    },
  });
};

// For login auth operations
export const useLogin = (
  options?: UseMutationOptions<AuthResponse, AxiosError, LoginCredentials>
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.login,
    onError: (error: AxiosError) => {
      console.error('Login failed:', error);
      tokenStorage.clearTokens();
      queryClient.removeQueries({ queryKey: userQueryKey.getUserkey() });
    },
    ...options
  });
};

// For register auth operations
export const useRegister = (
  options?: UseMutationOptions<any, AxiosError, RegisterCredentials>
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.register,
    onError: () => {
      tokenStorage.clearTokens();
      queryClient.removeQueries({ queryKey: userQueryKey.getUserkey() });
    },
    ...options
  });
};

// For logout operations
export const useLogout = (
  options?: UseMutationOptions<void, AxiosError, void>
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onError: (error) => {
      console.error('Logout error:', error);
      tokenStorage.clearTokens();
      queryClient.clear();
    },
    onSettled: () => {
      window.location.href = ROUTES.LOGIN.path;
    },
    ...options
  });
};

export const useVerfiyOTp = (
  options?: UseMutationOptions<any, AxiosError, any>
) => {
  return useMutation({
    mutationFn: authService.verifyOtp,
    ...options
  });
};


export const useVerfiyForgotpasswordOtp = (
  options?: UseMutationOptions<any, AxiosError, any>
) => {
  return useMutation({
    mutationFn: authService.verifyForgotPasswordOtp,
    ...options
  });
};


// Forgot Password
export const useForgotPassword = (
  options?: UseMutationOptions<any, AxiosError, any>
) => {
  return useMutation({
    mutationFn: authService.forgotPassword,
    onError: (error) => {
      console.error('Forgot password failed:', error);
    },
    ...options,
  });
};

// Reset Password
export const useResetPassword = (
  options?: UseMutationOptions<any, AxiosError, any>
) => {
  return useMutation({
    mutationFn: authService.resetPassword,
    onError: (error) => {
      console.error('Reset password failed:', error);
    },
    ...options,
  });
};

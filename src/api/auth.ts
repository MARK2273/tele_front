import { useMutation, useQuery } from '.';
import { type UseMutationOptions } from '@tanstack/react-query';
import { authService } from './service/auth.service';
import { tokenStorage } from './utils/tokenStorage';
import { jwtUtils } from './utils/jwtUtlis';
import { authQueryKey } from './common/auth.queryKey';
import type { AxiosError } from 'axios';
import type { LoginCredentials, RegisterCredentials } from './types';
import { axiosPost } from './axios';

// For current user
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authQueryKey.getUserKey(),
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
// export const useLogin = (
//   options?: UseMutationOptions<AuthResponse, AxiosError, LoginCredentials>
// ) => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: authService.login,
//     onError: (error: AxiosError) => {
//       console.error('Login failed:', error);
//       tokenStorage.clearTokens();
//       queryClient.removeQueries({ queryKey: userQueryKey.getUserKey() });
//     },
//     ...options
//   });
// };



export const useLogin = () => {
  return useMutation({
    mutationKey: authQueryKey.login(),
    mutationFn: async (data: LoginCredentials) => {
      const res = await axiosPost('/auth/login', {
        data,
      });
      return res?.data;
    }
  });
};
// For register auth operations
export const useRegister = (
  options?: UseMutationOptions<any, AxiosError, RegisterCredentials>
) => {
  return useMutation({
    mutationFn: authService.register,
    ...options
  });
};

// For logout operations
export const useLogout = (
  options?: UseMutationOptions<void, AxiosError, void>
) => {
  return useMutation({
    mutationFn: authService.logout,
    ...options
  });
};

export const useVerifyOTP = (
  options?: UseMutationOptions<any, AxiosError, any>
) => {
  return useMutation({
    mutationFn: authService.verifyOtp,
    ...options
  });
};


export const useVerifyForgotPasswordOtp = (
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

import { useMutation, useQuery } from '.';
import { type UseMutationOptions } from '@tanstack/react-query';
import { tokenStorage } from './utils/tokenStorage';
import { jwtUtils } from './utils/jwtUtlis';
import { authQueryKey } from './common/auth.queryKey';
import { axiosPost, axiosGet } from './axios';

import type { AxiosError } from 'axios';
import type { LoginCredentials, RegisterCredentials, User, AuthTokens, LoginResponse, RegisterResponse, MessageResponse, OTPResponse, BackendResponse } from './types';

// For current user
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authQueryKey.getUserKey(),
    queryFn: async (): Promise<User> => {
      const response = await axiosGet('/auth/me');
      // Backend returns { success: true, data: User }
      return response.data.data;
    },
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
  options?: UseMutationOptions<LoginResponse, AxiosError, LoginCredentials>
) => {
  return useMutation({
    mutationKey: authQueryKey.login(),
    mutationFn: async (credentials: LoginCredentials): Promise<LoginResponse> => {
      const response = await axiosPost('/auth/login', { data: credentials });
      return response.data;
    },
    ...options
  });
};

// For register auth operations
export const useRegister = (
  options?: UseMutationOptions<RegisterResponse, AxiosError, RegisterCredentials>
) => {
  return useMutation({
    mutationFn: async (credentials: RegisterCredentials): Promise<RegisterResponse> => {
      const response = await axiosPost('/auth/register', { data: credentials });
      return response.data;
    },
    ...options
  });
};

export const useTherapistRegister = (
  options?: UseMutationOptions<RegisterResponse, AxiosError, RegisterCredentials>
) => {
  return useMutation({
    mutationFn: async (credentials: RegisterCredentials): Promise<RegisterResponse> => {
      const response = await axiosPost('/auth/therapist-register', { data: credentials });
      return response.data;
    },
    ...options
  });
};

export const useTherapistOnboard = (
  options?: UseMutationOptions<RegisterResponse, AxiosError, RegisterCredentials>
) => {
  return useMutation({
    mutationFn: async (credentials: RegisterCredentials): Promise<RegisterResponse> => {
      const response = await axiosPost('/auth/therapist-onboard', { data: credentials });
      return response.data;
    },
    ...options
  });
};

// For logout operations
export const useLogout = (
  options?: UseMutationOptions<MessageResponse, AxiosError, void>
) => {
  return useMutation({
    mutationFn: async (): Promise<MessageResponse> => {
      const refreshToken = tokenStorage.getRefreshToken();
      if (refreshToken) {
        const response = await axiosPost('/auth/logout', { data: { refreshToken } });
        return response.data;
      }
      return { success: true, message: 'Logged out locally' };
    },
    ...options
  });
};

export const useVerifyOtp = (
  options?: UseMutationOptions<OTPResponse, AxiosError, { otp: string; token: string }>
) => {
  return useMutation({
    mutationFn: async (data: { otp: string; token: string }): Promise<OTPResponse> => {
      const response = await axiosPost('/auth/verify-login-otp', { data });
      return response.data;
    },
    ...options
  });
};

export const useVerifyForgotPasswordOtp = (
  options?: UseMutationOptions<OTPResponse, AxiosError, { otp: string; token: string }>
) => {
  return useMutation({
    mutationFn: async (data: { otp: string; token: string }): Promise<OTPResponse> => {
      const response = await axiosPost('/auth/verify-otp', { data });
      return response.data;
    },
    ...options
  });
};

export const useResendOtp = (
  options?: UseMutationOptions<OTPResponse, AxiosError, { token: string }>
) => {
  return useMutation({
    mutationFn: async (data: { token: string }): Promise<OTPResponse> => {
      const response = await axiosPost('/auth/resend-otp', { data });
      return response.data;
    },
    ...options
  });
};

// Forgot Password
export const useForgotPassword = (
  options?: UseMutationOptions<MessageResponse, AxiosError, { email: string }>
) => {
  return useMutation({
    mutationFn: async (data: { email: string }): Promise<MessageResponse> => {
      const response = await axiosPost('/auth/forgot-password', { data: { email: data.email } });
      return response.data;
    },
    ...options,
  });
};

// Reset Password
export const useResetPassword = (
  options?: UseMutationOptions<MessageResponse, AxiosError, { token: string; newPassword: string }>
) => {
  return useMutation({
    mutationFn: async ({ token, newPassword }: { token: string; newPassword: string }): Promise<MessageResponse> => {
      const response = await axiosPost('/auth/reset-password', {
        data: { token, new_password: newPassword }
      });
      return response.data;
    },

    ...options,
  });
};

// Refresh Token (additional hook you might need)
export const useRefreshToken = (
  options?: UseMutationOptions<BackendResponse<AuthTokens>, AxiosError, string>
) => {
  return useMutation({
    mutationFn: async (refreshToken: string): Promise<BackendResponse<AuthTokens>> => {
      const response = await axiosPost('/auth/refresh', {
        data: { refreshToken }
      });
      return response.data;
    },
    ...options
  });
};
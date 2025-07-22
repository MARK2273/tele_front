import { axiosPost, axiosGet } from '../axios';
import type { AuthTokens, LoginCredentials, RegisterCredentials, User } from '../types';

import { tokenStorage } from '../utils/tokenStorage';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> => {
    const response = await axiosPost('/api/auth/login', { data: credentials });
    return response.data;
  },

  register: async (credentials: RegisterCredentials): Promise<{ user: User; tokens: AuthTokens }> => {
    const response = await axiosPost('/api/auth/register', { data: credentials });
    return response.data;
  },


  refreshToken: async (refreshToken: string): Promise<AuthTokens> => {
    const response = await axiosPost('/api/auth/refresh', {
      data: { refreshToken }
    });
    return response.data;
  },

  logout: async (): Promise<void> => {
    const refreshToken = tokenStorage.getRefreshToken();
    if (refreshToken) {
      await axiosPost('/api/auth/logout', { data: { refreshToken } });
    }
  },

  verifyOtp: async (data: { otp: number; token: string }): Promise<void> => {
    const response = await axiosPost('/api/auth/verify-login-otp', { data });
    return response.data;
  },

  verifyForgotPasswordOtp: async (data: { otp: number; token: string }): Promise<void> => {
    const response = await axiosPost('/api/auth/verify-otp', { data });
    return response.data;
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await axiosGet('/api/auth/me');
    return response.data;
  },

  forgotPassword: async (data: { email: string }): Promise<void> => {

    const response = await axiosPost('/api/auth/forgot-password', { data: { email: data.email } });
    return response.data;
  },

  resetPassword: async ({ token, newPassword }: { token: string, newPassword: string }): Promise<void> => {
    const response = await axiosPost('/api/auth/reset-password', {
      data: { token, new_password: newPassword }
    });
    return response.data;
  }
};

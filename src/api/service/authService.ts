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

  getCurrentUser: async (): Promise<User> => {
    const response = await axiosGet('/api/auth/me');
    return response.data;
  },

  forgotPassword: async (email: string): Promise<void> => {
    await axiosPost('/api/auth/forgot-password', { data: { email } });
  },

  resetPassword: async (token: string, password: string): Promise<void> => {
    await axiosPost('/api/auth/reset-password', {
      data: { token, password }
    });
  }
};

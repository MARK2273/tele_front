import type { AuthTokens } from "../types";

const TOKEN_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
} as const;

type StorageType = 'localStorage' | 'sessionStorage';

export const tokenStorage = {
  getAccessToken: (storageType: StorageType = 'localStorage'): string | null => {
    const storage = storageType === 'sessionStorage' ? sessionStorage : localStorage;
    return storage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
  },

  getRefreshToken: (storageType: StorageType = 'localStorage'): string | null => {
    const storage = storageType === 'sessionStorage' ? sessionStorage : localStorage;
    return storage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
  },

  setTokens: (tokens: AuthTokens): void => {
    localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, tokens.accessToken);
    localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, tokens.refreshToken);
    sessionStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, tokens.accessToken);
    sessionStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  },

  clearTokens: (): void => {
    sessionStorage.clear();
    localStorage.clear()
  },

  hasValidTokens: (storageType: StorageType = 'localStorage'): boolean => {
    const accessToken = tokenStorage.getAccessToken(storageType);
    const refreshToken = tokenStorage.getRefreshToken(storageType);
    return !!(accessToken && refreshToken);
  },

};
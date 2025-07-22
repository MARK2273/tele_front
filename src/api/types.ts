// Core User and Auth Types
export interface User {
  user_id: string;
  email: string;
  name: string;
  role?: string;
  tenant_id?: string;

}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Credential Types
export interface LoginCredentials {
  email: string;
  password: string;
  role?: string;
}

export interface RegisterCredentials extends LoginCredentials {
  first_name: string;
  last_name: string;
  password: string;
  email: string;
  role: string;

}

// Response Types
export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

// State Types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Context Type
export interface AuthContextType {
  // Data from React Query
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Mutations
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  refreshAuthToken: () => Promise<void>;

  // Mutation states
  isLoginLoading: boolean;
  isRegisterLoading: boolean;
  isLogoutLoading: boolean;
  loginError: string | null;
  registerError: string | null;

  // Utilities
  clearError: () => void;
}
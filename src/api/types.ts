import type { FormData } from '@/pages/Profile/types';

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

export interface UpdateTherapistBasicDetailsCredentials
  extends Omit<
    FormData,
    | 'gender'
    | 'languages'
    | 'marital_status'
    | 'area_of_focus'
    | 'video_session'
    | 'clinic_session'
    | 'age'
  > {
  gender: string;
  marital_status: string;
  languages: { new: string[]; deleted: string[] };
  area_of_focus: { new: string[]; deleted: string[] };
  session_type: { new: string[]; deleted: string[] };
  user_id: string;
}

export interface GetTherapistBasicDetailsResponseType {
  data: Omit<FormData, 'video_session' | 'clinic_session'> & {
    email_verified: boolean;
    session_types: string[];
  };
}

export interface GetLanguagesResponseType {
  data: {
    id: string;
    code: string;
    name: string;
  }[];
}

export interface GetFieldOptionByTypeResponseType {
  data: { data: { id: string; name: string }[] };
}

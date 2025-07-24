// ==========================================
// User and Role Types
// ==========================================

export type UserRole = 'client' | 'therapist';

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
  name: string;
  email_verified: boolean;
  created_at: string;
  updated_at?: string;
  last_login?: string;
  tenant_id?: string;
}

export interface AuthenticatedUser extends User {
  accessToken: string;
  refreshToken: string;
}

// ==========================================
// Authentication Types
// ==========================================

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: string;
}

export interface RegisterCredentials {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role?: UserRole;
}

// ==========================================
// API Request Types
// ==========================================

export interface OTPRequest {
  otp: string;
  token: string;
}



// ==========================================
// API Response Types
// ==========================================

// Base response structure
export interface BackendResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

// Specific response data types
export interface LoginData {
  token: string;
  refreshToken?: string;
  email_verified: boolean;
  user: User;
}

export interface RegisterData {
  token: string;
  user: User;
}

export interface OTPData {
  token: string;
  refreshToken: string;
  user: User;
}

export interface BackendResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface BackendLoginData {
  token: string;
  refreshToken?: string;
  email_verified: boolean;
  user: User;
}

export interface BackendRegisterData {
  token: string;
  user: User;
}

export interface BackendOTPData {
  token: string;
  refreshToken: string;
  user: User;
}

// Response type aliases
export type LoginResponse = BackendResponse<LoginData>;
export type RegisterResponse = BackendResponse<RegisterData>;
export type OTPResponse = BackendResponse<OTPData>;
export type UserResponse = BackendResponse<User>;
export type MessageResponse = BackendResponse<never>;
export type RefreshTokenResponse = BackendResponse<AuthTokens>;

// ==========================================
// Error Types
// ==========================================

export interface APIError {
  success: false;
  message: string;
  errors?: Record<string, string>;
}

// ==========================================
// Type Guards
// ==========================================

export const isAuthenticatedUser = (user: User | null): user is AuthenticatedUser => {
  return Boolean(user && 'accessToken' in user && 'id' in user);
};

export const isAPIError = (response: unknown): response is APIError => {
  return (
    typeof response === 'object' &&
    response !== null &&
    'success' in response &&
    (response as APIError).success === false
  );
};

export const isBackendResponse = <T>(response: unknown): response is BackendResponse<T> => {
  return (
    typeof response === 'object' &&
    response !== null &&
    'success' in response &&
    typeof (response as BackendResponse<T>).success === 'boolean'
  );
};



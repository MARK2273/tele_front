import type { FormData } from '@/pages/Profile/types';

// Core User and Auth Types
// ==========================================
// User and Role Types
// ==========================================

// export type UserRole = 'client' | 'therapist' | 'admin';

export enum UserRole {
  CLIENT = 'client',
  THERAPIST = 'therapist',
  ADMIN = 'admin',
}

export type UserRoleSlugs = 'CT' | 'TP' | 'AD';

// Mapping from UserRole keys to UserRoleSlugs
export const UserRoleToSlug: Record<UserRole, UserRoleSlugs> = {
  [UserRole.CLIENT]: 'CT',
  [UserRole.THERAPIST]: 'TP',
  [UserRole.ADMIN]: 'AD',
} as const;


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
  role: UserRoleSlugs;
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
// User types
export interface TherapistUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
}

// Therapist types
export interface Therapist {
  id: string;
  user_id: string;
  tenant_id: string;
  bio: string | null;
  years_experience: number | null;
  hourly_rate: number | null;
  token: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  user: TherapistUser;
}

// Availability slot types
export interface AvailabilitySlot {
  id: string;
  tenant_id: string;
  therapist_id: string;
  start_time: string;
  end_time: string;
  status: string;
  therapist: Therapist;
}

// API Response types
export interface GetAvailabilityResponse {
  success: boolean;
  message: string;
  data: {
    data: AvailabilitySlot[];
    total: number;
    page: number;
    limit: number;
  };
}

// Hook parameter types
export interface GetAvilibleSlotParams {
  therapist_id: string;
  tenant_id: string;
  page?: number;
  limit?: number;
  date?: string;
}

export interface CreateAvilibleSlotData {
  therapist_id: string;
  start_time: string;
  end_time: string;
  status: string;
}

export interface CreateAvilibleSlotParams {
  data: CreateAvilibleSlotData;
  tenant_id: string;
}

export interface RemoveAvilibleSlotParams {
  id: string;
  tenant_id: string;
}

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
  data: Omit<FormData, 'video_session' | 'clinic_session' | 'languages'> & {
    email_verified: boolean;
    session_types: string[];
    languages: { id: string; name: string }[];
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

export const isAuthenticatedUser = (
  user: User | null
): user is AuthenticatedUser => {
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

export const isBackendResponse = <T>(
  response: unknown
): response is BackendResponse<T> => {
  return (
    typeof response === 'object' &&
    response !== null &&
    'success' in response &&
    typeof (response as BackendResponse<T>).success === 'boolean'
  );
};

export interface ExperienceType {
  start_year: number;
  start_month: number;
  designation: string;
  end_month?: number | null;
  end_year?: number | null;
  id: number;
}

export interface GetTherapistExperienceResponseType extends ExperienceType {
  organization: string;
  location: string;
}

export interface GetAllTherapistExperienceResponseType {
  organization: string;
  location: string;
  experiences: ExperienceType[];
}

export interface UpdateTherapistExperiencePayloadType {
  designation: string;
  organization: string;
  location: string;
  start_year: string;
  start_month: string;
  end_year?: string;
  end_month?: string;
}
export interface CreateOrUpdateTherapistExperienceReturnType {
  id: string;
  designation: string;
  organization: string;
  location: string;
  start_year: string;
  start_month: string;
  end_year?: string;
  end_month?: string;
}

export interface CreateTherapistExperiencePayloadType {
  designation: string;
  organization: string;
  location: string;
  start_year: string;
  start_month: string;
  end_year?: string;
  end_month?: string;
}

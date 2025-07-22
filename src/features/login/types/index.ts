// Define the form data type
export interface SignInFormData {
  email: string;
  password: string;
  role?: string;
  rememberMe?: boolean
}

// Define component props type (if needed for future extensions)
export interface SignInProps {
  onSubmit?: (data: SignInFormData) => void;
  isLoading?: boolean;
}



export interface User {
  id: string;
  email?: string;
  name?: string;
  role?: string;
  // Add other user properties as needed
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role?: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
  [key: string]: string | Object;
}


export interface registerResponse {
  data: Object;
  message: string;
  [key: string]: string | object;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}


export interface regirationfromInterface {
  firstName: string;
  lastName: string;
  email: string;
  createPassword: string;
  confirmPassword: string;
  remember?: boolean;
}


export interface ResetPasswordFormInterface {
  newPassword: string;
  confirmPassword: string;
  oldPassword: string;

}

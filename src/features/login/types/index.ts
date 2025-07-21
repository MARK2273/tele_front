// Define the form data type
export interface SignInFormData {
  email: string;
  password: string;
  rememberMe: boolean;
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
  // Add other user properties as needed
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}


export interface regirationfromInterface {
  firstName: string;
  lastName: string;
  createPassword: string;
  confirmPassword: string;
  remember: boolean;
}



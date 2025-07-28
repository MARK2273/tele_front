export interface PasswordFormInterface {
    createPassword: string;
    confirmPassword: string;
    acceptTerms: boolean;
}

// Interface for the registration form
export interface RegistrationFormInterface {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    clinicName: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
}

export interface RegisterCredentials {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  clinicName: string;
  password: string;
  token: string | null;
}

export interface VerifyOtpCredentials {
  otp_code: string;
  token: string | null;
}

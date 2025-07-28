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
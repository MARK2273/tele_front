import * as yup from 'yup';


export const registrationSchema = yup.object().shape({
    firstName: yup
        .string()
        .required('First name is required'),

    lastName: yup
        .string()
        .required('Last name is required'),


    email: yup
        .string()
        .required('Email is required')
        .email('Please enter a valid email address'),

    phone: yup
        .string()
        .required('Phone number is required'),
    clinicName: yup
        .string()
        .required('Clinic name is required'),


    password: yup
        .string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters')
        .max(128, 'Password must not exceed 128 characters')
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
            'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
        ),

    confirmPassword: yup
        .string()
        .required('Please confirm your password')
        .oneOf([yup.ref('password')], 'Passwords must match'),

    acceptTerms: yup
        .boolean()
        .required('You must accept the terms and conditions')
        .oneOf([true], 'You must accept the terms and conditions'),
});

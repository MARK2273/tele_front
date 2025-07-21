import * as yup from 'yup'
export const signInSchema = yup.object().shape({
    email: yup
        .string().defined()
        .required('Email is required')
        .email('Invalid email address'),
    password: yup.string().defined().required('Password is required'),
    rememberMe: yup.boolean().defined(),
});


export const registrationSchema = yup.object().shape({
    firstName: yup
        .string().defined()
        .required('First name is required')
        .min(2, 'First name must be at least 2 characters')
        .max(50, 'First name cannot exceed 50 characters'),

    lastName: yup
        .string().defined()
        .required('Last name is required')
        .min(2, 'Last name must be at least 2 characters')
        .max(50, 'Last name cannot exceed 50 characters').nonNullable().defined(),

    createPassword: yup
        .string().defined()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters')
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
            'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
        ).nonNullable().defined(),

    confirmPassword: yup
        .string().defined()
        .required('Please confirm your password')
        .oneOf([yup.ref('createPassword')], 'Passwords must match').nonNullable().defined(),

    remember: yup.boolean().nonNullable().defined()
});
import * as yup from 'yup';

export const schema = yup.object().shape({
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters'),
  lastName: yup
    .string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters'),
  email: yup
    .string()
    .email('Invalid email address')
    .required('Email is required'),

  dateOfBirth: yup
    .date()
    .required('Date of birth is required')
    .nullable()
    .defined(),
  gender: yup
    .string()
    .required('Gender is required')
    .oneOf(['Female', 'Male', 'Other']),
  age: yup
    .string()
    .matches(/^\d+$/, 'Age must be a number')
    .required('Age is required'),
  maritalStatus: yup
    .string()
    .required('Marital status is required')
    .oneOf(['Single', 'Married', 'Divorced', 'Widowed']),
  videoSessions: yup.boolean().nullable().defined(),
  atClinic: yup.boolean().nullable().defined(),
  languages: yup
    .array()
    .of(yup.string().required('Language cannot be empty'))
    .min(1, 'At least one language is required')
    .required('Languages are required'),
  specializations: yup
    .array()
    .of(yup.string().required('Specialization cannot be empty'))
    .min(1, 'At least one specialization is required')
    .required('Specializations are required'),
  clinicAddress: yup
    .string()
    .nullable()
    .defined()
    .test(
      'clinic-address-required-if-at-clinic',
      "Clinic address is required when 'At Clinic' is selected",
      function (value) {
        const { atClinic } = this.parent;
        if (atClinic && (!value || value.trim() === '')) {
          return this.createError({
            message: "Clinic address is required when 'At Clinic' is selected",
          });
        }
        return true;
      }
    ),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  country: yup.string().required('Country is required'),
  postalCode: yup
    .string()
    .matches(/^\d{5}$/, 'Postal code must be 5 digits')
    .required('Postal code is required'),
  bio: yup
    .string()
    .max(500, 'Bio must be 500 characters or less')
    .required('Bio is required'),
});

export const experienceSchema = yup.object({
  designation: yup.string().required('Designation is required'),
  hospitalName: yup
    .string()
    .required('Hospital Name is required')
    .nonNullable()
    .defined(),
  location: yup
    .string()
    .required('location is required')
    .nonNullable()
    .defined(),

  currentlyWorking: yup.boolean().required(),
  startDate: yup.object({
    month: yup.string().required('Start month is required').defined(),
    year: yup.string().required('Start year is required').defined(),
  }),
});

export const awardSchema = yup.object({
  awardName: yup.string().required('Award name is required'),

  associatedWith: yup.string().nonNullable().defined(), // optional
  issuer: yup.string().nonNullable().defined(), // optional
  date: yup.string().nonNullable().defined(), // optional (can add .matches() for formatting if needed)
  description: yup.string().nonNullable().defined(), // optional

  issueDate: yup
    .object({
      month: yup.string().required('Issue month is required'),
      year: yup.string().required('Issue year is required'),
    })
    .defined(),
});

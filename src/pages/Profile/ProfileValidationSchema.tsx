import { GenderEnum, MaritalStatusEnum } from '@/enums';
import * as yup from 'yup';

export const schema = yup.object().shape({
  first_name: yup
    .string()
    .label('First name')
    .required('First name is required')
    .min(2)
    .max(50),
  last_name: yup
    .string()
    .label('Last Name')
    .required('Last name is required')
    .min(2)
    .max(50),
  email: yup
    .string()
    .label('Email')
    .email('Invalid email address')
    .required('Email is required'),
  phone: yup.string().label('Phone').nullable(),
  dob: yup.date().label('Date of birth').nullable().defined(),
  gender: yup
    .object()
    .shape({
      label: yup.string().required(),
      value: yup.string().required(),
    })
    .label('Gender')
    .required(),
  age: yup.number().label('Age').required(),
  marital_status: yup
    .object()
    .shape({
      label: yup.string().required(),
      value: yup.string().required(),
    })
    .label('Marital status')
    .required(),
  video_session: yup.boolean().nullable().defined(),
  clinic_session: yup.boolean().nullable().defined(),
  languages: yup
    .array()
    .of(
      yup.object().shape({
        label: yup.string().required(),
        value: yup.string().required(),
      })
    )
    .label('Languages')
    .min(1)
    .required(),
  area_of_focus: yup
    .array()
    .of(
      yup.object().shape({
        label: yup.string().required(),
        value: yup.string().required(),
      })
    )
    .label('Specialization')
    .min(1)
    .required(),
  clinic_address: yup
    .string()
    .label('Clinic address')
    .nullable()
    .defined()
    .test(
      'clinic-address-required-if-at-clinic',
      "Clinic address is required when 'At Clinic' is selected",
      function (value) {
        const { clinic_session } = this.parent;
        if (clinic_session && (!value || value.trim() === '')) {
          return this.createError({
            message: "Clinic address is required when 'At Clinic' is selected",
          });
        }
        return true;
      }
    ),
  address: yup.string().label('Personal address').nullable(),
  bio: yup.string().label('Bio').max(500).required(),
  profile_image: yup.string().label('Profile Image').nullable(),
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

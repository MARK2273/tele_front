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
  phone: yup.string().label('Phone').required(),
  dob: yup.date().label('Date of birth').defined(),
  gender: yup.string().label('Gender').required(),
  age: yup
    .number()
    .label('Age')
    .required()
    .min(1, 'Age must be at least 1')
    .max(120, 'Age must be realistic')
    // TODO - positive
    .positive(),
  marital_status: yup.string().label('Marital status').required(),
  video_session: yup.boolean().nullable(),
  clinic_session: yup
    .boolean()
    .nullable()
    .test(
      'at-least-one',
      'At least one session type must be selected',
      function (value) {
        const { video_session } = this.parent;
        return value || video_session;
      }
    ),
  languages: yup.array().of(yup.string()).label('Languages'),
  // .min(1)
  // .required(),
  area_of_focus: yup
    .array()
    .of(yup.string())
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

export const experienceSchema = yup
  .object({
    designation: yup.string().required().nonNullable().label('Designation'),
    organization: yup
      .string()
      .required('Organization is required')
      .nonNullable()
      .label('Organization'),
    location: yup.string().required().nonNullable().label('Location'),
    currentlyWorking: yup.boolean(),
    start_month: yup
      .number()
      .required()
      .min(1, 'Start month must be between 1 and 12')
      .max(12, 'Start month must be between 1 and 12')
      .label('Start month'),
    start_year: yup.number().required().label('Start year'),
    end_month: yup
      .number()
      .nullable()
      .when('currentlyWorking', {
        is: false,
        then: (schema) =>
          schema
            .label('End month')
            .required()
            .min(1, 'End month must be between 1 and 12')
            .max(12, 'End month must be between 1 and 12'),
        otherwise: (schema) => schema.nullable().notRequired(),
      }),
    end_year: yup
      .number()
      .nullable()
      .when('currentlyWorking', {
        is: false,
        then: (schema) =>
          schema.label('End year').required().min(1900, 'End year is invalid'),
        otherwise: (schema) => schema.nullable().notRequired(),
      }),
  })
  .test(
    'end-date-validation',
    'End date cannot be before start date',
    function (value) {
      const { start_month, start_year, end_month, end_year, currentlyWorking } =
        value;

      if (currentlyWorking || !end_month || !end_year) return true;

      const start = new Date(start_year, start_month - 1);
      const end = new Date(end_year, end_month - 1);

      if (end < start) {
        return this.createError({
          path: 'end_year',
          message: 'End date cannot be before start date',
        });
      }

      return true;
    }
  );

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

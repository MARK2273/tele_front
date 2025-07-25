import { GenderEnum, MaritalStatusEnum } from '@/enums';
import { generateYears } from '@/helper';

export const MONTHS = [
  { label: 'January', value: 1 },
  { label: 'February', value: 2 },
  { label: 'March', value: 3 },
  { label: 'April', value: 4 },
  { label: 'May', value: 5 },
  { label: 'June', value: 6 },
  { label: 'July', value: 7 },
  { label: 'August', value: 8 },
  { label: 'September', value: 9 },
  { label: 'October', value: 10 },
  { label: 'November', value: 11 },
  { label: 'December', value: 12 },
];
export const LANGUAGES = [
  { value: 'en', label: 'English', disabled: false },
  { value: 'fr', label: 'French', disabled: false },
  { value: 'es', label: 'Spanish', disabled: false },
  { value: 'de', label: 'German', disabled: false },
  { value: 'zh', label: 'Chinese', disabled: false },
  { value: 'ja', label: 'Japanese', disabled: false },
  { value: 'ko', label: 'Korean', disabled: false },
  { value: 'ru', label: 'Russian', disabled: false },
  { value: 'ar', label: 'Arabic', disabled: false },
  { value: 'pt', label: 'Portuguese', disabled: false },
  { value: 'it', label: 'Italian', disabled: false },
  { value: 'nl', label: 'Dutch', disabled: false },
  { value: 'sv', label: 'Swedish', disabled: false },
  { value: 'no', label: 'Norwegian', disabled: false },
  { value: 'da', label: 'Danish', disabled: false },
  { value: 'fi', label: 'Finnish', disabled: false },
  { value: 'pl', label: 'Polish', disabled: false },
  { value: 'tr', label: 'Turkish', disabled: false },
  { value: 'el', label: 'Greek', disabled: false },
  { value: 'th', label: 'Thai', disabled: false },
  { value: 'vi', label: 'Vietnamese', disabled: false },
  { value: 'he', label: 'Hebrew', disabled: false },
  { value: 'cs', label: 'Czech', disabled: false },
  { value: 'ro', label: 'Romanian', disabled: false },
  { value: 'hu', label: 'Hungarian', disabled: false },
  { value: 'uk', label: 'Ukrainian', disabled: false },
];
export const GENDER_OPTION = [
  { value: GenderEnum.FEMALE, label: GenderEnum.FEMALE, disabled: false },
  { value: GenderEnum.MALE, label: GenderEnum.MALE, disabled: false },
  { value: GenderEnum.OTHER, label: GenderEnum.OTHER, disabled: false },
];

export const MARTIAL_STATUS_OPTION = [
<<<<<<< HEAD:src/constants/CommonConstant.ts
  {
    value: MaritalStatusEnum.SINGLE,
    label: MaritalStatusEnum.SINGLE,
  },
  {
    value: MaritalStatusEnum.MARRIED,
    label: MaritalStatusEnum.MARRIED,
  },
  {
    value: MaritalStatusEnum.DIVORCED,
    label: MaritalStatusEnum.DIVORCED,
  },
  {
    value: MaritalStatusEnum.WIDOWED,
    label: MaritalStatusEnum.WIDOWED,
  },
=======
  { value: 'Single', label: 'Single', disabled: false },
  { value: 'Married', label: 'Married', disabled: false },
  { value: 'Divorced', label: 'Divorced', disabled: false },
  { value: 'Widowed', label: 'Widowed', disabled: false },
>>>>>>> 248fc3dfa4fcc791e7d81ecd18aff18a38719840:src/constants/CommanConstant.tsx
];

export const GENDERS: { [key in GenderEnum]: GenderEnum } = {
  [GenderEnum.FEMALE]: GenderEnum.FEMALE,
  [GenderEnum.MALE]: GenderEnum.MALE,
  [GenderEnum.OTHER]: GenderEnum.OTHER,
};

export const MARITAL_STATUS = {
  [MaritalStatusEnum.SINGLE]: MaritalStatusEnum.SINGLE,
  [MaritalStatusEnum.DIVORCED]: MaritalStatusEnum.DIVORCED,
  [MaritalStatusEnum.MARRIED]: MaritalStatusEnum.MARRIED,
  [MaritalStatusEnum.WIDOWED]: MaritalStatusEnum.WIDOWED,
};

export const YEARS = generateYears(1960);

//REMOVE
export const USER_ID = '8abe9f96-a865-4fc3-8901-5129ca894695';
export const TENANT_ID = '6e48d215-2b20-4f21-9cd5-ec8db9036061';
export const THERAPIST_ID = 'cc1bace8-6ef5-4a45-9776-9a77de520efe';

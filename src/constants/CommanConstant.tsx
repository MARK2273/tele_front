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
  { value: 'Female', label: 'Female', disabled: false },
  { value: 'Male', label: 'Male', disabled: false },
  { value: 'Other', label: 'Other', disabled: false },
];

export const MARTIAL_STATUS_OPTION = [
  { value: 'Single', label: 'Single', disabled: false },
  { value: 'Married', label: 'Married', disabled: false },
  { value: 'Divorced', label: 'Divorced', disabled: false },
  { value: 'Widowed', label: 'Widowed', disabled: false },
];

export const YEARS = generateYears(1960);

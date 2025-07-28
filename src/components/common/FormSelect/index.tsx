import CustomSelect, { type SelectOption } from '@/stories/Common/CustomSelect';
import {
  Controller,
  type Control,
  type FieldErrors,
  type FieldValues,
  type Path,
} from 'react-hook-form';

interface Props<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  error?: FieldErrors<T>;
  options: SelectOption[];
  placeholder?: string;
  isMulti?: boolean;
  isSearchable?: boolean;
  className?: string;
  rules?: object;
  isDisabled?: boolean;
}
const FormSelect = <T extends FieldValues>({
  name,
  control,
  error,
  options,
  isDisabled,
  placeholder = 'Select',
  isMulti = false,
  isSearchable = true,
  className = '',
  rules = { required: `${placeholder} is required` },
}: Props<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => {
        const selectedOptions = isMulti
          ? options.filter((option) => field.value?.includes(option.value))
          : options.find((option) => option.value === field.value) || null;

        return (
          <CustomSelect
            isMulti={isMulti}
            isDisabled={isDisabled}
            isSearchable={isSearchable}
            options={options}
            value={selectedOptions}
            onChange={(selected: SelectOption | SelectOption[] | null) => {
              if (isMulti) {
                const selectedArray = (selected as SelectOption[]) || [];
                field.onChange(selectedArray.map((opt) => opt.value));
              } else {
                field.onChange((selected as SelectOption)?.value || '');
              }
            }}
            placeholder={placeholder}
            className={`w-full ${className} ${error ? 'border-red-500' : ''}`}
            error={`${error || ''}`}
          />
        );
      }}
    />
  );
};

export default FormSelect;

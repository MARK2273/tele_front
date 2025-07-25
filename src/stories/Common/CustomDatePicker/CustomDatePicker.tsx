import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './datePicker.css';
import { Icon } from "@/stories/Common";

export interface CustomDatePickerProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  minDate?: Date;
  maxDate?: Date;
  dateFormat?: string;
  placeholderText?: string;
  showTimeSelect?: boolean;
  showMonthDropdown?: boolean;
  showYearDropdown?: boolean;
  scrollableYearDropdown?: boolean;
  dropdownMode?: 'scroll' | 'select';
  className?: string;
  isClearable?: boolean;
  disabled?: boolean;
  name?: string;
  id?: string;
  error?: string;
  inline?: boolean;
  label?: string;
  labelClass?: string;
  isRequired?: boolean;
  parentClassName?: string;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  selected,
  onChange,
  minDate,
  maxDate,
  dateFormat = 'dd/MM/yyyy',
  placeholderText = 'Select date',
  showTimeSelect = false,
  showMonthDropdown = true,
  showYearDropdown = true,
  scrollableYearDropdown = false,
  dropdownMode = 'scroll',
  className,
  isClearable = false,
  disabled = false,
  name,
  id,
  error,
  inline,
  label,
  labelClass,
  isRequired,
  parentClassName,
  ...props
}) => {
  return (
    <div className={`w-full ${parentClassName}`}>
      {label && (
        <label
          className={`flex items-center gap-1 text-blackdark text-base font-normal leading-5 whitespace-nowrap mb-2.5 ${labelClass}`}>
          {label}{' '}
          {isRequired && <span className="text-red-500 font-medium">*</span>}
        </label>
      )}
      <div className="relative" >
        <DatePicker
          selected={selected}
          onChange={onChange}
          minDate={minDate}
          showIcon={true}
          maxDate={maxDate}
          dateFormat={dateFormat}
          placeholderText={placeholderText}
          showTimeSelect={showTimeSelect}
          showMonthDropdown={showMonthDropdown}
          showYearDropdown={showYearDropdown}
          scrollableYearDropdown={scrollableYearDropdown}
          dropdownMode={dropdownMode}
          className={className}
          isClearable={isClearable}
          disabled={disabled}
          name={name}
          inline={inline}
          id={id}
          showPopperArrow={false}
          {...props}
        />
        <div className="absolute top-2/4 -translate-y-2/4 right-3.5 cursor-pointer">
          <Icon name="calendar" />
        </div>
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default CustomDatePicker;

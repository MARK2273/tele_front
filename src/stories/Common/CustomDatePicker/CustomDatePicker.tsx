import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './datePicker.css';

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
  ...props
}) => {
  return (
    <>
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
        id={id}
        {...props}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </>
  );
};

export default CustomDatePicker;

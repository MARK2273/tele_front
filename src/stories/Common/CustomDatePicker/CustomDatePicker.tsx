import React, { useEffect, useRef, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './datePicker.css';
import { Button, Icon, type IconNameType } from "@/stories/Common";
import clsx from 'clsx';
import Select from '../CustomSelect/Select';

export interface CustomDateClass {
  date: Date;
  className: string;
}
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
  iconClassName?: string;
  icons?: IconNameType;
  showIcon?: boolean;
  headerClassName?: string;
  legendIndicator?: boolean;
  placement?: "bottom-start" | "bottom-end" | "top-start" | "top-end";
  customDateClasses?: CustomDateClass[];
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
  iconClassName,
  icons = 'calendar',
  showIcon = true,
  headerClassName,
  legendIndicator = false,
  placement = "bottom-start",
  customDateClasses = [],
  ...props
}) => {

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const yearOptions = Array.from({ length: 100 }, (_, i) => ({
    label: (1950 + i).toString(),
    value: 1950 + i,
  }));

  const [open, setOpen] = useState<boolean>(false);

  const handleIconClick = () => {
    if (!disabled) {
      setOpen((prev) => !prev); // Toggle open
      setTimeout(() => {
        datePickerRef.current?.input?.focus(); // Focus input to open calendar
      }, 0);
    }
  };

  const [dynamicPlacement, setDynamicPlacement] = useState<
    "bottom-start" | "bottom-end" | "top-start" | "top-end"
  >(placement);

  const datePickerRef = useRef<DatePicker | null>(null);

  // Function to get custom class for a specific date
  const getCustomDateClass = (date: Date): string => {
    const customClass = customDateClasses.find(customDate => 
      customDate.date.getDate() === date.getDate() &&
      customDate.date.getMonth() === date.getMonth() &&
      customDate.date.getFullYear() === date.getFullYear()
    );
    return customClass?.className || '';
  };

  useEffect(() => {
    if (datePickerRef.current) {
      const rect = datePickerRef.current.input?.getBoundingClientRect();
      const modalParent = document.querySelector(".modal-parent");

      let availableRightSpace = window.innerWidth - (rect?.right ?? 0);
      let availableLeftSpace = rect?.left ?? 0;

      if (modalParent) {
        const modalRect = modalParent.getBoundingClientRect();
        availableRightSpace = modalRect.right - (rect?.right ?? 0);
        availableLeftSpace = (rect?.left ?? 0) - modalRect.left;
      }

      if (availableRightSpace < 250) {
        setDynamicPlacement("bottom-start");
      } else if (availableLeftSpace < 250) {
        setDynamicPlacement("bottom-end");
      } else {
        setDynamicPlacement(placement);
      }
    }
  }, [placement, open]);


  return (
    <>
      <div className={clsx('w-full', parentClassName,
        inline ? 'inline-datepicker' : ''
      )}>
        {label && (
          <label
            className={`flex items-center gap-1 text-blackdark text-base font-normal leading-5 whitespace-nowrap mb-2.5 ${labelClass}`}>
            {label}{' '}
            {isRequired && <span className="text-red-500 font-medium">*</span>}
          </label>
        )}
        <div className="relative" >
          <DatePicker
            ref={datePickerRef}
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
            popperPlacement={dynamicPlacement}
            inline={inline}
            id={id}
            showPopperArrow={false}
            locale="en-GB"
            calendarStartDay={1}
            dayClassName={getCustomDateClass}
            {...props}
            renderCustomHeader={({
              date,
              changeYear,
              changeMonth,
              decreaseMonth,
              increaseMonth,
              prevMonthButtonDisabled,
              nextMonthButtonDisabled,
            }) => (
              <>
                <div className={clsx("flex items-center justify-between bg-surface py-2.5 px-5 rounded-t-10px", headerClassName)}>
                  <Button
                    variant="none"
                    onClick={decreaseMonth}
                    isDisabled={prevMonthButtonDisabled}
                    className="!p-0"
                    icon={
                      <Icon name='calendarLeftArrow' className='text-blackdark' />
                    }
                  />
                  <span className="text-base font-semibold leading-22px text-blackdark">
                    {date.toLocaleString("default", { month: "long" })}{" "}
                    {date.getFullYear()}
                  </span>
                  <Button
                    variant='none'
                    onClick={increaseMonth}
                    isDisabled={nextMonthButtonDisabled}
                    className="!p-0"
                    icon={
                      <Icon name='calendarRightArrow' className='text-blackdark' />
                    }
                  />
                </div>
                <div className={clsx('flex items-center justify-between gap-5 mt-3',
                  inline ? '' : 'px-5'
                )}>
                  {/* Month Dropdown */}
                  <Select
                    options={months.map((month, index) => ({
                      label: month,
                      value: index,
                    }))}
                    value={{
                      label: months[date.getMonth()],
                      value: date.getMonth(),
                    }}
                    onChange={(option) => changeMonth((option as any).value)}
                    isClearable={false}
                    isSearchable={false}
                    parentClassName='w-1/2'
                    StylesConfig={{
                      control: () => ({
                        background: 'transparent'
                      }),
                      menu: () => ({
                        background: '#F8FBFF'
                      }),
                      singleValue: () => ({
                        textAlign: 'left'
                      }),
                      option: () => ({
                        textAlign: 'left'
                      })
                    }}
                  />
                  {/* Year Dropdown */}
                  <Select
                    options={yearOptions}
                    value={{
                      label: date.getFullYear().toString(),
                      value: date.getFullYear(),
                    }}
                    onChange={(option) => changeYear((option as any).value)}
                    isClearable={false}
                    isSearchable={false}
                    parentClassName='w-1/2'
                    StylesConfig={{
                      control: () => ({
                        background: 'transparent'
                      }),
                      menu: () => ({
                        background: '#F8FBFF'
                      }),
                      singleValue: () => ({
                        textAlign: 'left'
                      }),
                      option: () => ({
                        textAlign: 'left'
                      })
                    }}
                  />
                </div>
              </>
            )}
          />
          {showIcon && (
            <div onClick={handleIconClick}
              className="absolute top-2/4 -translate-y-2/4 right-3.5 cursor-pointer">
              <Icon name={icons} className={clsx('', iconClassName)} />
            </div>
          )}
        </div>
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>
      {
        legendIndicator && (
          <ul className='flex items-center gap-5 flex-wrap mt-5'>
            <li className='flex items-center gap-1.5'>
              <span className='w-3.5 h-3.5 rounded-full bg-primary'></span>
              <span className='text-sm font-semibold leading-18px text-primarygray'>Today</span>
            </li>
            <li className='flex items-center gap-1.5'>
              <span className='w-3.5 h-3.5 rounded-full bg-greendarklight border border-primary'></span>
              <span className='text-sm font-semibold leading-18px text-primarygray'>Selection</span>
            </li>
            <li className='flex items-center gap-1.5'>
              <span className='w-3.5 h-3.5 rounded-full bg-Green'></span>
              <span className='text-sm font-semibold leading-18px text-primarygray'>Available</span>
            </li>
            <li className='flex items-center gap-1.5'>
              <span className='w-3.5 h-3.5 rounded-full bg-primary/20'></span>
              <span className='text-sm font-semibold leading-18px text-primarygray'>Not Available/ Previous Day</span>
            </li>
          </ul>
        )
      }
    </>
  );
};

export default CustomDatePicker;

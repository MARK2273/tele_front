import type { DatePickerProps } from "react-datepicker";
import Icon from "../Icon";
import 'react-datepicker/dist/react-datepicker.css';
import { useEffect, useRef, useState } from "react";
import moment from "moment";
import DatePicker from "react-datepicker";
import { DATE_FORMATS } from '../../../helper/dateUtils';

type TimeSelectProps = {
    label?: string;
    parentClassName?: string;
    placeholder?: string;
    value?: Date | null | string;
    onChange?: (time: string) => void;
    labelClassName?: string;
    className?: string;
    timeIntervals?: number;
    error?: string;
    errorClass?: string;
    isDisabled?: boolean;
    isClearable?: boolean;
    name?: string;
    // register?: UseFormRegisterReturn | undefined;
    filterTime?: (time: Date) => boolean;
    isISOString?: boolean;
    injectTimes?: Date[];
    isRequired?: boolean;
};

export const TimeSelect: React.FC<DatePickerProps & TimeSelectProps> = (
    {
        error,
        errorClass,
        label,
        parentClassName,
        placeholder = 'Select time',
        value,
        onChange,
        labelClassName,
        className,
        timeIntervals = 15,
        isDisabled = false,
        name = '',
        isClearable = false,
        filterTime,
        minDate,
        maxDate,
        minTime,
        maxTime,
        injectTimes = [],
        isISOString = true,
        isRequired = false,
        ...restProps
    }
) => {

    const datePickerRef = useRef<DatePicker | null>(null);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [injectedTimes, setInjectedTimes] = useState<Date[]>(injectTimes);

    const parseTimeValue = (timeValue: string | Date | null | undefined) => {
        if (!timeValue) return null;

        if (timeValue instanceof Date) return timeValue;

        const parsedTime = moment(timeValue);
        return parsedTime.isValid() ? parsedTime.toDate() : null;
    };

    useEffect(() => {
        setStartDate(parseTimeValue(value));
    }, [value]);

    useEffect(() => {
        if (!startDate || isDisabled) return;
        const minutes = moment(startDate).minutes();
        if (minutes % timeIntervals !== 0) {
            setInjectedTimes((prevTimes) => {
                const existingTimes = prevTimes.map((time) =>
                    moment(time).format('HH:mm')
                );
                const newTime = moment(startDate).format('HH:mm');
                if (!existingTimes.includes(newTime)) {
                    return [...prevTimes, startDate];
                }
                return prevTimes;
            });
        }
    }, [startDate, timeIntervals, isDisabled]);

    const handleIconClick = () => {
        if (!isDisabled && datePickerRef.current) {
            datePickerRef.current.setFocus();
        }
    };

    const handleDateChange = (date: Date | null) => {
        if (isDisabled) return;

        setStartDate(date);

        if (!isISOString) {
            const timeString = moment(date).format(DATE_FORMATS.DEFAULT);
            return onChange?.(timeString);
        }

        if (onChange && isISOString) {
            const timeString = moment(date).toISOString();
            onChange(timeString);
        }
    };

    return (
        <div className={`w-full ${parentClassName}`}>
            <div className="flex flex-col gap-2.5">
                {label && (
                    <label
                        htmlFor="time-picker"
                        className={`flex items-center gap-1 text-blackdark text-base font-normal leading-5 whitespace-nowrap ${labelClassName}`}>
                        {label}{' '}
                        {isRequired && <span className="text-red-500 font-medium">*</span>}
                    </label>
                )}
                <div className="relative w-full">
                    <DatePicker
                        {...restProps}
                        selected={startDate}
                        minDate={minDate}
                        maxDate={maxDate}
                        minTime={minTime}
                        maxTime={maxTime}
                        onChange={handleDateChange}
                        showTimeSelect
                        showTimeSelectOnly
                        timeIntervals={timeIntervals}
                        name={name}
                        injectTimes={injectedTimes}
                        timeCaption="Time"
                        isClearable={isClearable}
                        filterTime={filterTime}
                        showPopperArrow={false}
                        dateFormat="h:mm aa"
                        className={`px-4 pr-8 py-2.5 border border-solid border-surface text-blackdark rounded-10px focus:outline-primary focus:outline-1 w-full placeholder:text-primarygray truncate ${className} ${error ? '!border-red-500' : ''}
                        ${isDisabled ? 'cursor-not-allowed opacity-80' : 'cursor-pointer'}`}
                        wrapperClassName="w-full"
                        ref={datePickerRef}
                        placeholderText={placeholder}
                        popperClassName="time_picker_parent"
                        disabled={isDisabled}
                        clearButtonClassName="!right-8"
                    />
                    <div
                        onClick={handleIconClick}
                        className={`absolute right-3 top-2/4 -translate-y-2/4 ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                            }`}>
                        <Icon name="todotimer" className="text-blackdark" />
                    </div>
                </div>
            </div>
            {error && (
                <p className={`helper__text text-red-500 text-xs mt-1.5 ${errorClass}`}>
                    {error}
                </p>
            )}
        </div>
    )
}

export default TimeSelect
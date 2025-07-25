import clsx from 'clsx';
import React from 'react';

interface RadioProps {
    id: string;
    label: string;
    isChecked?: boolean;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    labelPlacement?: 'start' | 'end';
    name?: string;
    value?: string;
    isDefaultChecked?: boolean;
    labelClass?: string;
    parentClassName?: string;
    isDisabled?: boolean;
    errorMessage?: string;
}

export const RadioField: React.FC<RadioProps> = ({
    id,
    label,
    isChecked,
    onChange,
    className,
    labelPlacement = 'end',
    name,
    value,
    isDefaultChecked,
    labelClass,
    parentClassName,
    isDisabled = false
}) => {
    const renderLabel = () =>
        label ? (
            <label
                htmlFor={id}
                className={clsx(
                    'text-base text-blackdark leading-22px font-normal cursor-pointer',
                    labelClass
                )}>
                {label}
            </label>
        ) : null;
    return (
        <div className={clsx('relative flex items-center gap-2.5', parentClassName)}>
            {labelPlacement === 'start' && renderLabel()}
            <input
                id={id}
                type="radio"
                disabled={isDisabled}
                name={name}
                value={value}
                checked={isChecked}
                onChange={onChange}
                className={clsx(
                    'w-4 h-4 rounded-full accent-primarygray checked:accent-blackdark cursor-pointer',
                    className
                )}
                defaultChecked={isDefaultChecked}
            />
            {labelPlacement === 'end' && renderLabel()}
        </div>
    );
};

export default RadioField;

import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import PhoneInput, {
  type CountryData,
  type PhoneInputProps,
} from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './styles.css';

interface PhoneInputEventProps {
  onChange: (formattedValue: string) => void;
  onMount: (
    value: string,
    data: CountryData | object,
    formattedValue: string
  ) => void;
}

export interface PhoneFieldProps extends PhoneInputProps {
  label?: string;
  labelClass?: string;
  isRequired?: boolean;
  inputClass?: string;
  parentClassName?: string;
  inputParentClassName?: string;
  error?: string;
  isReadOnly?: boolean;
  onChange?: PhoneInputEventProps['onChange'];
  onMount?: PhoneInputEventProps['onMount'];
  portalId?: string;
  isModal?: boolean;
}

export const PhoneField: React.FC<PhoneFieldProps> = ({
  label,
  labelClass,
  isRequired,
  parentClassName,
  inputParentClassName,
  country = 'us',
  enableSearch = true,
  inputClass,
  buttonClass,
  error,
  isReadOnly = false,
  disabled,
  onChange,
  onMount,
  portalId = '',
  dropdownClass,
  isModal = false,
  value,
  ...props
}) => {
  const [dropDownPosition, setDropDownPosition] = useState<number>(0);
  const phoneDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (portalId && !isReadOnly) {
      const updateDropDownPosition = () => {
        if (phoneDivRef.current) {
          const scrollTop = phoneDivRef.current.getBoundingClientRect();
          setDropDownPosition(scrollTop.top);
        }
      };

      updateDropDownPosition();
      window.addEventListener('resize', updateDropDownPosition);
      const portalElement = document.querySelector(`#${portalId}`);
      const scrollContainer = isModal
        ? portalElement?.querySelector('#modal_body')
        : portalElement;

      scrollContainer?.addEventListener('scroll', updateDropDownPosition);

      // Observe changes to the span element
      const observer = new MutationObserver(updateDropDownPosition);

      if (phoneDivRef.current) {
        observer.observe(phoneDivRef.current, {
          childList: true,
        }); // Observe text content changes
      }

      return () => {
        if (portalId) {
          scrollContainer?.removeEventListener(
            'scroll',
            updateDropDownPosition
          );
        }
        window.removeEventListener('resize', updateDropDownPosition);

        observer.disconnect();
      };
    }
  }, [portalId, isReadOnly]);

  if (isReadOnly && (!value || value === '-')) {
    return <span className="text-sm text-primarygray">-</span>;
  }

  return (
    <div className={clsx('relative group', parentClassName)}>
      {label && (
        <label
          className={clsx(
            'text-blackdark text-sm font-normal mb-1.5 block leading-5',
            labelClass,
            isReadOnly && '!hidden'
          )}
        >
          {label}{' '}
          {isRequired && (
            <span className="text-Red-500 font-normal text-base leading-18px">
              *
            </span>
          )}
        </label>
      )}
      <div ref={phoneDivRef} className={clsx('relative', inputParentClassName)}>
        <PhoneInput
          value={value}
          dropdownStyle={portalId ? { top: dropDownPosition } : undefined}
          country={country}
          enableAreaCodes={true}
          enableSearch={enableSearch}
          dropdownClass={clsx(dropdownClass, {
            '!fixed !z-10 !mt-12 ': !!portalId,
          })}
          {...props}
          containerClass=""
          inputClass={clsx(
            'phonefield_input !h-auto  text-sm !leading-5 p-3.5 !rounded-10px text-blackdark',
            inputClass,
            error && '!border-red-500 shadow-none ',
            isReadOnly
              ? '!cursor-text  !w-auto'
              : '!bg-Gray-400  !border !border-solid border-Gray-200  !w-full'
          )}
          buttonClass={clsx(
            'dropdown_button  ',
            buttonClass,
            isReadOnly && '!hidden',
            {
              ' shadow-none': error,
            }
          )}
          searchClass=""
          onMount={onMount}
          // TO_SEE
          onChange={(value, data, event, formattedValue) => {
            onChange?.(formattedValue); // ✅ pass formatted value back up
          }}
          disabled={isReadOnly || disabled}
        />
        {error && (
          <p
            className={clsx(
              'text-red-500 text-xs mt-1.5',
              isReadOnly && '!hidden'
            )}
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default PhoneField;

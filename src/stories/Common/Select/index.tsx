import clsx from 'clsx';
import React, { forwardRef, type JSX } from 'react';
import ReactSelect, { type GroupBase, type SelectInstance, type StylesConfig, components as defaultComponents } from 'react-select';
import CreatableSelect from 'react-select/creatable';
import SectionLoader from '../Loader/Spinner';
import Icon, { type IconNameType } from '../Icon';
export type OptionTypeGlobal = { label?: string; value: string };

export type SelectGroup = GroupBase<OptionTypeGlobal>;
export type DefaultStylesConfig<OptionType> = StylesConfig<
    OptionType,
    boolean,
    GroupBase<OptionType>
>;


export type SelectOption = {
  value: string | number;
  label: string;
  disabled?: boolean;
  icon?: IconNameType;
};

export interface SelectProps<
    Option,
    IsMulti extends boolean,
    Group extends GroupBase<Option>
> extends React.ComponentProps<typeof ReactSelect<Option, IsMulti, Group>> {
    label?: string;
    parentClassName?: string;
    labelClassName?: string;
    error?: string;
    isRequired?: boolean;
    isCreatable?: boolean;
    isMenuIsOpen?: boolean;
    StylesConfig?: StylesConfig<Option, IsMulti, Group>;
    errorClass?: string;
    portalRootId?: string | true;
}

// 🔁 Custom Dropdown Indicator with rotate animation
const CustomDropdownIndicator = (props: any) => {
    const { menuIsOpen } = props.selectProps;

    return (
        <defaultComponents.DropdownIndicator {...props}>
            <Icon name='dropdownArrow' />
        </defaultComponents.DropdownIndicator>
    );
};

export const Select = forwardRef(
    <Option, IsMulti extends boolean, Group extends GroupBase<Option>>(
        {
            label = '',
            placeholder,
            parentClassName = '',
            labelClassName = '',
            error = '',
            components,
            isRequired = false,
            options = [],
            className,
            onChange,
            onMenuOpen,
            name = '',
            value,
            isCreatable = false,
            isDisabled = false,
            isClearable = false,
            isSearchable = true,
            isMenuIsOpen,
            StylesConfig: stylesConfigProp,
            onMenuScrollToBottom,
            onMenuClose,
            onInputChange,
            isLoading,
            errorClass,
            filterOption,
            portalRootId,
            getOptionLabel,
            formatOptionLabel,
            menuPlacement,
            ...otherProps
        }: SelectProps<Option, IsMulti, Group>,
        ref: React.LegacyRef<SelectInstance<Option, IsMulti, Group>>
    ) => {
        // 🔁 Merge default component with custom icon
        const mergedComponents = {
            DropdownIndicator: CustomDropdownIndicator,
            ...components,
        };
        const customStyles: StylesConfig<Option, IsMulti, Group> = {
            singleValue: (base, state) => ({
                ...base,
                color: '#2E3139',
                width: '100%',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                fontSize: '18px',
                ...(stylesConfigProp?.singleValue
                    ? stylesConfigProp.singleValue(base, state)
                    : {})
            }),
            control: (base, state) => ({
                ...base,
                background: '#fff',
                border: '1px solid #E8ECF3',
                borderRadius: '10px',
                '&:hover': { borderColor: '#E8ECF3' },
                outline: state.isFocused
                    ? '1px solid #43573C'
                    : error
                        ? '1px solid red'
                        : '1px solid transparent',
                boxShadow: 'none !important',
                ...(isDisabled
                    ? { opacity: '0.5', cursor: 'not-allowed', pointerEvents: 'auto' }
                    : {}),
                ...(stylesConfigProp?.control
                    ? stylesConfigProp.control(base, state)
                    : {})
            }),
            placeholder: (base, state) => ({
                ...base,
                ...(stylesConfigProp?.placeholder
                    ? stylesConfigProp.placeholder(base, state)
                    : {})
            }),
            valueContainer: (base, state) => ({
                ...base,
                ...(stylesConfigProp?.valueContainer
                    ? stylesConfigProp.valueContainer(base, state)
                    : {})
            }),
            input: (base, state) => ({
                ...base,
                color: '#2E3139', // Text color of the search input
                ...(stylesConfigProp?.input ? stylesConfigProp.input(base, state) : {})
            }),
            indicatorSeparator: (base) => ({ ...base, display: 'none' }),
            dropdownIndicator: (base, state) => ({
                ...base,
                color: '#2E3139',
                '&:hover': { color: '#2E3139' },
                transform: state.selectProps.menuIsOpen
                    ? 'rotate(180deg)'
                    : 'rotate(0deg)',
                transition: 'transform 0.3s ease-in-out',
                ...(stylesConfigProp?.dropdownIndicator
                    ? stylesConfigProp.dropdownIndicator(base, state)
                    : {})
            }),
            menu: (base, state) => ({
                ...base,
                padding: '0px',
                overflow: 'hidden',
                borderRadius: '10px',
                boxShadow: '0px 0px 24px 0px #0000001F',
                ...(stylesConfigProp?.menu ? stylesConfigProp.menu(base, state) : {})
            }),
            menuList: (base, state) => ({
                ...base,
                padding: '0px',
                '&::-webkit-scrollbar': {
                    display: 'none',
                },
                ...(stylesConfigProp?.menuList
                    ? stylesConfigProp.menuList(base, state)
                    : {})
            }),
            option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                    ? '#43573C'
                    : state.isFocused
                        ? 'rgba(67, 87, 60, 0.3)'
                        : '',
                color: state.isSelected ? '#fff' : '#2E3139',
                '&:hover': {
                    backgroundColor: state.isSelected
                        ? '#43573C'
                        : 'rgba(67, 87, 60, 0.3)', // Prevent hover effect on selected option
                    color: state.isSelected ? '#fff' : '#2E3139'
                },
                padding: '10px 14px',
                fontSize: '18px',
                ...(stylesConfigProp?.option
                    ? stylesConfigProp.option(base, state)
                    : {})
            }),
            noOptionsMessage: (base) => ({
                ...base
            }),
            multiValue: (base, state) => ({
                ...base,
                ...(stylesConfigProp?.multiValue
                    ? stylesConfigProp.multiValue(base, state)
                    : {})
            }),
            multiValueLabel: (base, state) => ({
                ...base,
                ...(stylesConfigProp?.multiValueLabel
                    ? stylesConfigProp.multiValueLabel(base, state)
                    : {})
            }),
            multiValueRemove: (base, state) => ({
                ...base,
                ...(stylesConfigProp?.multiValueRemove
                    ? stylesConfigProp.multiValueRemove(base, state)
                    : {})
            }),
            loadingIndicator: (base, state) => ({
                ...base,
                ...(stylesConfigProp?.loadingIndicator
                    ? stylesConfigProp.loadingIndicator(base, state)
                    : {})
            })
        };
        const getPortalTarget = () =>
            typeof portalRootId === 'string'
                ? document.getElementById(portalRootId) || undefined
                : typeof portalRootId === 'boolean'
                    ? document.body
                    : undefined;
        return (
            <div className={clsx('relative flex flex-col gap-2.5', parentClassName)}>
                {label && (
                    <label
                        className={clsx('flex items-center gap-1 text-blackdark text-sm font-normal leading-5 whitespace-nowrap', labelClassName)}>
                        {label}
                        {isRequired && <span className="text-red-500 font-medium">*</span>}
                    </label>
                )}
                <div className={clsx(error && 'border-red', 'w-full')}>
                    {!isCreatable ? (
                        <ReactSelect
                            getOptionLabel={getOptionLabel}
                            formatOptionLabel={formatOptionLabel}
                            placeholder={placeholder}
                            isLoading={isLoading}
                            loadingMessage={() => (
                                <SectionLoader
                                    className="relative h-6"
                                    size="h-5 w-5 !border-[3px]"
                                />
                            )}
                            styles={customStyles}
                            options={options}
                            name={name}
                            filterOption={filterOption}
                            menuPlacement={menuPlacement || 'auto'}
                            onMenuClose={onMenuClose}
                            onMenuOpen={onMenuOpen}
                            onMenuScrollToBottom={onMenuScrollToBottom}
                            onInputChange={onInputChange}
                            ref={ref}
                            components={mergedComponents}
                            onChange={onChange}
                            value={value}
                            isDisabled={isDisabled}
                            isClearable={isClearable}
                            isSearchable={isSearchable}
                            menuIsOpen={isMenuIsOpen}
                            className={className}
                            menuPortalTarget={getPortalTarget()}
                            {...otherProps}
                        />
                    ) : (
                        <CreatableSelect
                            placeholder={placeholder}
                            styles={customStyles}
                            options={options}
                            onMenuOpen={onMenuOpen}
                            components={mergedComponents}
                            ref={ref}
                            onChange={onChange}
                            value={value}
                            className={className}
                            isDisabled={isDisabled}
                            isClearable={isClearable}
                            menuIsOpen={isMenuIsOpen}
                            menuPortalTarget={getPortalTarget()}
                            {...otherProps}
                        />
                    )}
                    {error && (
                        <p className={`text-red-500 text-xs mt-1.5 ${errorClass}`}>
                            {error}
                        </p>
                    )}
                </div>
            </div>
        );
    }
) as <Option, IsMulti extends boolean, Group extends GroupBase<Option>>(
    props: SelectProps<Option, IsMulti, Group>
) => JSX.Element;

export default Select;
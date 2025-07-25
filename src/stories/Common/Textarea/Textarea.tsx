import React from 'react';
import type { UseFormRegister } from 'react-hook-form';

interface TextAreaProps {
  label?: string;
  placeholder?: string;
  error?: string;
  register?: UseFormRegister<HTMLFormElement>;
  rows?: number;
  className?: string;
  name?: string;
}

const TextArea: React.FC<TextAreaProps> = ({
  label,
  placeholder = '',
  error,
  rows = 4,
  className = '',
  ...rest
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-1">{label}</label>
      )}
      <textarea
        {...(register && name ? register(name) : {})}
        rows={rows}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-10px border-primarylight ${error ? 'border-red-500' : ''} ${className}`}
        {...rest}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default TextArea;

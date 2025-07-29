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
  register,
  rows = 4,
  className = '',
  name,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-1">{label}</label>
      )}
      <textarea
        id={name}
        {...(register && name ? register(name) : {})}
        rows={rows}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-10px border-primarylight ${error ? 'border-red-500' : ''} ${className}`}
        name={name}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default TextArea;

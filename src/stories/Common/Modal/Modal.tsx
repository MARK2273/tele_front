import clsx from 'clsx';
import { X } from 'lucide-react';
import React from 'react';
import Button from '../Button';

type ModalProps = {
  title?: string;
  className?: string;
  parentClassName?: string;
  children?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  isOpen: boolean;
  onClose: () => void;
  closeButton?: boolean;
};

const Modal = ({
  title,
  className,
  parentClassName = '',
  children = '',
  size = 'md',
  isOpen,
  onClose,
  closeButton = true,
}: ModalProps) => {
  if (!isOpen) return null;

  // Explicit Tailwind width classes for each size
  const modalSize = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-3xl',
  }[size];

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
      e.stopPropagation();
    }
  };

  return (
    <div
      className={clsx(
        'fixed inset-0 z-[9999]   bg-black/60 flex items-center justify-center transition-opacity duration-300',
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none',
        parentClassName
      )}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={clsx(
          'bg-white rounded-lg shadow-xl lg:max-h-[90vh] w-full mx-4  overflow-visible',
          modalSize,
          className
        )}
      >
        {(title || closeButton) && (
          <div className="flex justify-between items-center mb-2 border-b border-b-gray-300 p-6 ">
            {title && (
              <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
            )}
            {closeButton && (
              <Button
                onClick={onClose}
                variant="none"
                className="text-gray-500 !p-0 hover:text-gray-700 focus:outline-none"
                aria-label="Close modal"
                icon={<X className="w-6 h-6" />}
              />
            )}
          </div>
        )}
        <div className=" px-6  pb-6">{children}</div>
      </div>
    </div>
  );
};

export default Modal;

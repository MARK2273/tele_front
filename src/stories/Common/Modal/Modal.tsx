import clsx from 'clsx';
import React, { type JSX } from 'react';
import Button from '../Button';
import Icon from '../Icon';

export type ModalSizeType = 'xs' | 'sm' | 'md' | 'lg';

type ModalProps = {
  title?: string;
  className?: string;
  parentClassName?: string;
  contentClassName?: string;
  children?: React.ReactNode;
  size?: ModalSizeType;
  isOpen: boolean;
  onClose: () => void;
  closeButton?: boolean;
  footer?: JSX.Element;
  footerClassName?: string;
};

const Modal = ({
  title,
  className,
  parentClassName = '',
  children = '',
  size = 'md',
  isOpen,
  onClose,
  contentClassName,
  closeButton = true,
  footer,
  footerClassName,
}: ModalProps) => {
  if (!isOpen) return null;

  // Explicit Tailwind width classes for each size
  const modalSize = {
    xs: 'sm:max-w-501px',
    sm: 'md:max-w-699px',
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
        'fixed inset-0 z-50 bg-blackdark/80 flex items-center justify-center',
        parentClassName
      )}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={clsx(
          'bg-white rounded-20px mx-4 md:mx-0 w-[calc(100%-32px)] transition-all duration-500 ease-in-out',
          modalSize,
          className
        )}
      >
        {(title || closeButton) && (
          <div className="flex justify-between items-center border-b border-surface p-30px pb-5">
            {title && (
              <h2 className="text-2xl font-bold text-blacldark">{title}</h2>
            )}
            {closeButton && (
              <Button
                onClick={onClose}
                variant="none"
                className="text-blackdark !p-0"
                aria-label="Close modal"
                icon={
                  <Icon name="close" className="w-30px h-30px icon-wrapper" />
                }
              />
            )}
          </div>
        )}
        <div
          className={clsx(
            'p-30px pt-5 overflow-y-auto',
            contentClassName,
            footer ? 'max-h-[calc(100dvh-206px)]' : 'max-h-[calc(100dvh-126px)]'
          )}
        >
          {children}
        </div>
        {footer && (
          <div className={clsx('p-30px pt-0', footerClassName)}>{footer}</div>
        )}
      </div>
    </div>
  );
};

export default Modal;

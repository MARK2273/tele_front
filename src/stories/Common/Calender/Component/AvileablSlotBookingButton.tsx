import React, { memo, useCallback } from 'react';
import { CheckIcon, X } from 'lucide-react';
import type { AvileablSlotBookingButtonInterface } from '../types';
import Button from '../../Button';

const AvileablSlotBookingButtonComponent: React.FC<
  AvileablSlotBookingButtonInterface
> = ({ handleConfirmSelection, handleSelectionCleaner }) => {
  const stopEventPropagation = useCallback((e: React.SyntheticEvent) => {
    e.stopPropagation();
  }, []);

  const handleConfirmClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      handleConfirmSelection();
    },
    [handleConfirmSelection]
  );

  return (
    <div
      draggable={false}
      onMouseDown={stopEventPropagation}
      onMouseUp={stopEventPropagation}
      onClick={stopEventPropagation}
      className="absolute z-50 right-2  bottom-[0px] flex gap-1"
    >
      <Button
        draggable={false}
        variant="none"
        icon={<CheckIcon size={16} />}
        onClick={handleConfirmClick}
        className="bg-green-500 text-white !p-1 rounded-full"
      />

      <Button
        draggable={false}
        variant="none"
        onClick={handleSelectionCleaner}
        icon={<X size={16} />}
        className="bg-red-500 text-white !p-1 rounded-full"
      />
    </div>
  );
};

export const AvileablSlotBookingButton = memo(
  AvileablSlotBookingButtonComponent
);
AvileablSlotBookingButton.displayName = 'AvileablSlotBookingButton';

import { CheckIcon, X } from 'lucide-react';
import type { AvileablSlotBookingButtonInterface } from '../types';
import Button from '../../Button';

export const AvileablSlotBookingButton = ({
  handleConfirmSelection,
  setSelection,
}: AvileablSlotBookingButtonInterface) => {
  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      onMouseUp={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className="absolute z-50 right-2 top-1 flex gap-1"
    >
      <Button
        variant="none"
        icon={<CheckIcon size={16} />}
        onClick={(e) => {
          e.stopPropagation();
          handleConfirmSelection();
        }}
        className="bg-green-500 text-white !p-1 rounded-full"
      />

      <Button
        variant="none"
        onClick={(e) => {
          e.stopPropagation();
          setSelection({
            isSelecting: false,
            startIndex: null,
            endIndex: null,
            dayIndex: [],
          });
        }}
        icon={<X size={16} />}
        className="bg-red-500 text-white !p-1 rounded-full"
      />
    </div>
  );
};

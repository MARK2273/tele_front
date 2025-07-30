import React, { useMemo, useCallback } from 'react';
import type { SelecteSlotRangTimeInfoInterface } from '../types';

export const SelecteSlotRangTimeInfo = React.memo(
  ({ timeLine, selection, slotIndex }: SelecteSlotRangTimeInfoInterface) => {
    // Memoize the selected area info calculation
    const selectedAreaInfo = useMemo(() => {
      const startTime = timeLine[slotIndex]?.timeString;
      const endTime =
        selection?.endIndex !== null && selection?.endIndex !== undefined
          ? timeLine[selection.endIndex]?.timeString
          : null;

      if (!startTime) return '';
      if (!endTime) return startTime;

      return `${startTime} - ${endTime}`;
    }, [timeLine, selection?.endIndex, slotIndex]);

    // Memoize event handlers to prevent recreation on every render
    const stopPropagation = useCallback(
      (e: React.MouseEvent | React.SyntheticEvent) => {
        e.stopPropagation();
      },
      []
    );

    return (
      <div
        draggable={false}
        onMouseDown={stopPropagation}
        onMouseUp={stopPropagation}
        onClick={stopPropagation}
        className="z-50 flex justify-center gap-1 text-gray-500 select-none text-[10px] text-center items-center "
      >
        Make it available?
        <br />
        {selectedAreaInfo}
      </div>
    );
  }
);

SelecteSlotRangTimeInfo.displayName = 'SelecteSlotRangTimeInfo';

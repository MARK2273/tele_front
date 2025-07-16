import React from 'react';
import type { TimeSlot } from '../types';

export const TimeLineComponent = React.memo<{ timeLine: TimeSlot[], slotSize: number, displayHourOnly: boolean }>(({
  timeLine,
  slotSize,
  displayHourOnly
}) => {
  return (
    <div className="border-r border-gray-200 text-xs text-gray-500 w-[100px]">
      {timeLine.map((time: TimeSlot, i: number) => (
        <TimeLineItem
          key={time.timeString || i} // Better key using unique identifier
          time={time}
          index={i}
          slotSize={slotSize}
          displayHourOnly={displayHourOnly}
        />
      ))}
    </div>
  );
});

// Separate memoized component for individual time line items
const TimeLineItem = React.memo<{
  time: TimeSlot;
  index: number;
  slotSize: number
  displayHourOnly: boolean
}>(({ time, index, slotSize, displayHourOnly }) => {
  console.log(displayHourOnly, 'displayHourOnly')
  return (
    <div style={{ height: slotSize }} className=" border-b border-gray-200 px-2 flex justify-end items-start pt-1">
      {displayHourOnly ? (index % 2 === 0 && time?.label)
        : time?.label}
    </div>
  );
});

TimeLineComponent.displayName = 'TimeLineComponent';
TimeLineItem.displayName = 'TimeLineItem';
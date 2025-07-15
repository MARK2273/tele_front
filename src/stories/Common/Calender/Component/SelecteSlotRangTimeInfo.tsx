import type { SelecteSlotRangTimeInfoInterface } from '../types';

export const SelecteSlotRangTimeInfo = ({
  timeLine,
  selection,
  slotIndex,
}: SelecteSlotRangTimeInfoInterface) => {
  const getSelectedAreaInfo = () => {
    const startTime = timeLine[slotIndex].timeString;
    const endTime =
      selection?.endIndex && timeLine[selection.endIndex].timeString;
    return `${startTime} - ${endTime}`;
  };
  return (
    <div
      draggable={false}
      onMouseDown={(e) => e.stopPropagation()}
      onMouseUp={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className=" z-50 flex justify-center gap-1 text-gray-500 select-none text-[10px] text-center items-center"
    >
      {'Make it avilable ?'} <br />
      {getSelectedAreaInfo()}
    </div>
  );
};

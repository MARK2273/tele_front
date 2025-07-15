import type { TimeSlot } from '../types';

export const TimeLineComponent: React.FC<{ timeLine: TimeSlot[] }> = ({
  timeLine,
}) => {
  return (
    <div className="border-r border-gray-200 text-xs text-gray-500 w-[100px]">
      {timeLine.map((time: TimeSlot, i: number) => (
        <div
          key={i}
          className="h-[30px] border-b border-gray-200 px-2 flex justify-end items-start pt-1"
        >
          {i % 2 === 0 && time?.label}
        </div>
      ))}
    </div>
  );
};

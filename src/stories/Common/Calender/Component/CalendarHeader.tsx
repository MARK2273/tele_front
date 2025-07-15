import { isSameDay } from '../commanFunction';
import { MODECONSTANT, type CalendarHeaderProps } from '../types';

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  view,
  weekday,
}) => {
  return (
    <div
      className={`calendar-days-header text-[12px] border-y border-gray-200 sticky top-0 z-10 bg-white grid ${
        view === MODECONSTANT.DAY
          ? '[grid-template-columns:100px_85%]'
          : view === MODECONSTANT.MONTH
            ? 'grid-cols-7'
            : '[grid-template-columns:100px_repeat(7,_1fr)]'
      }`}
    >
      {view !== MODECONSTANT.MONTH && (
        <div className="day-header text-center py-2 border-gray-200 w-[100px] border-r font-medium"></div>
      )}

      {weekday.map((data, index) => (
        <div
          key={index}
          className={`day-header text-center py-2 border-gray-200 font-medium ${
            index < weekday.length - 1 ? 'border-r' : ''
          }`}
        >
          {`${data.day} ${
            view !== MODECONSTANT.MONTH ? data.date.split('-').slice(-1)[0] : ''
          }`}
          {isSameDay(data.date, new Date()) && (
            <label className="mx-3 bg-primary opacity-[0.9] px-2 py-[2px] rounded-2xl text-white">
              Today
            </label>
          )}
        </div>
      ))}
    </div>
  );
};

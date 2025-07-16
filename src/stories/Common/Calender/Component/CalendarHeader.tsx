import React, { memo, useEffect } from 'react';
import { isSameDay } from '../commanFunction';
import { MODECONSTANT, type CalendarHeaderProps } from '../types';
import moment from 'moment';
import { useRenderInfo } from '@uidotdev/usehooks';

const CalendarHeaderComponent: React.FC<CalendarHeaderProps> = ({ view, weekday }) => {


  const info: any = useRenderInfo("CalendarHeaderComponent");

  useEffect(() => {
    if (info.renderCount > 10) {
      console.warn("App is rendering too many times!");
    }
  }, [info.renderCount]);

  const gridClass = (() => {
    if (view === MODECONSTANT.DAY) return '[grid-template-columns:100px_85%]';
    if (view === MODECONSTANT.MONTH) return 'grid-cols-7';
    return '[grid-template-columns:100px_repeat(7,_1fr)]';
  })();

  return (
    <div
      className={`calendar-days-header text-[12px] border-y border-gray-200 sticky top-0 z-10 bg-white grid ${gridClass}`}
    >
      {view !== MODECONSTANT.MONTH && (
        <div className="day-header text-center py-2 border-gray-200 w-[100px] border-r font-medium" />
      )}

      {weekday.map((data, index) => (
        <div
          key={index}
          className={`day-header text-center py-2 border-gray-200 font-medium ${index < weekday.length - 1 ? 'border-r' : ''
            }`}
        >
          {`${data.day} ${view !== MODECONSTANT.MONTH ? data.date.split('-').slice(-1)[0] : ''
            }`}
          {isSameDay(data.date, moment()) && (
            <label className="mx-3 bg-primary opacity-[0.9] px-2 py-[2px] rounded-2xl text-white">
              Today
            </label>
          )}
        </div>
      ))}
    </div>
  );
};

export const CalendarHeader = memo(CalendarHeaderComponent, ((prevProps, nextProps) => {
  return prevProps.view === nextProps.view && prevProps.weekday.length === nextProps.weekday.length && prevProps.weekday.every((day, index) => day.date === nextProps.weekday[index].date)
}));
CalendarHeader.displayName = 'CalendarHeader';

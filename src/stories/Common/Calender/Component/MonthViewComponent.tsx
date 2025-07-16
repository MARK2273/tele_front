import React, { useEffect, useMemo } from 'react';
import Button from '../../Button';
import type { Appointment, MonthCellInterface, MonthViewComponentInterface } from '../types';
import { AppointmentCard } from './AppointmentCard';
import moment, { type Moment } from 'moment-timezone'
import { useRenderInfo } from '@uidotdev/usehooks';

const MonthView = ({
  month,
  appointments = [],
  handleAppointmentClick,
  timeZone = moment.tz.guess(),
}: MonthViewComponentInterface) => {
  const info: any = useRenderInfo("MonthView");

  useEffect(() => {
    if (info.renderCount > 10) {
      console.warn("App is rendering too many times!");
    }
  }, [info.renderCount]);

  // Create a lookup map for appointments by date for O(1) access
  const appointmentsByDate = useMemo(() => {
    const lookup = new Map<string, any[]>();

    appointments?.forEach((appointment) => {
      const appointmentDate = moment.tz(appointment.startTime, timeZone);
      const dateKey = `${appointmentDate.year()}-${appointmentDate.month()}-${appointmentDate.date()}`;

      if (!lookup.has(dateKey)) {
        lookup.set(dateKey, []);
      }
      lookup.get(dateKey)!.push(appointment);
    });

    return lookup;
  }, [appointments]);

  // Flatten month data once and memoize
  const flattenedMonth = useMemo(() => month.flat(), [month]);

  return (
    <>
      {flattenedMonth.map((cell, idx) => (
        <MonthCell
          key={`${cell.date}-${idx}`} // Better key using date + index
          cell={cell}
          appointments={appointmentsByDate.get(
            `${moment.tz(cell.date, timeZone).year()}-${moment.tz(cell.date, timeZone).month()}-${moment.tz(cell.date, timeZone).date()}`
          ) || []}
          handleAppointmentClick={handleAppointmentClick}
        />
      ))}
    </>
  );
}

// Separate memoized component for each month cell
const MonthCellComponent = ({
  cell,
  appointments,
  handleAppointmentClick,
}: MonthCellInterface) => {
  // Memoize visible appointments and count
  const { visibleAppointments, totalCount } = useMemo(() => {
    const visible = appointments.slice(0, 2);
    return {
      visibleAppointments: visible,
      totalCount: appointments.length,
    };
  }, [appointments]);

  return (
    <div
      className={`p-2 border-gray-200 border min-h-[200px] ${cell?.isCurrentMonth ? 'bg-white' : 'bg-gray-100 text-gray-400'
        }`}
    >
      {cell.day}
      <div className="flex flex-col gap-1 overflow-auto max-h-[180px] month-card-appoinment-cell">
        {visibleAppointments.map((appointment, index) => (
          <AppointmentCard
            key={`${appointment.id || appointment.startTime}-${index}`}
            onClick={handleAppointmentClick}
            index={index}
            appointment={appointment}
          />
        ))}
        {totalCount > 2 && (
          <Button
            variant="none"
            className="text-sm w-full text-gray-500 cursor-pointer flex justify-end mt-1 hover:bg-gray-200 !px-2 rounded-md !p-1"
            title={`+${totalCount - 2} more...`}
          />
        )}
      </div>
    </div>
  );
};


export const MonthViewComponent = React.memo(MonthView)

const MonthCell = React.memo(MonthCellComponent);


MonthViewComponent.displayName = 'MonthViewComponent';
MonthCell.displayName = 'MonthCell';



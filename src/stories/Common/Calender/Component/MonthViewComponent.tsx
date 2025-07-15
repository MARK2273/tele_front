import Button from '../../Button';
import type { MonthViewComponentInterface } from '../types';
import { AppointmentCard } from './AppointmentCard';

export const MonthViewComponent = ({
  month,
  appointments,
  handleAppointmentClick,
}: MonthViewComponentInterface) => {
  return month.flat().map((cell, idx) => {
    let count = 0;
    return (
      <div
        key={idx}
        className={`p-2 border-gray-200 border min-h-[200px] ${
          cell?.isCurrentMonth ? 'bg-white' : 'bg-gray-100 text-gray-400'
        }`}
      >
        {cell.day}
        <div className="flex flex-col gap-1 overflow-auto max-h-[180px] month-card-appoinment-cell">
          {appointments
            ?.map((appointment, index) => {
              const appointmentDate = new Date(appointment.startTime);
              const cellDate = new Date(cell.date);

              if (
                appointmentDate.getFullYear() === cellDate.getFullYear() &&
                appointmentDate.getMonth() === cellDate.getMonth() &&
                appointmentDate.getDate() === cellDate.getDate()
              ) {
                return (
                  <AppointmentCard
                    onClick={handleAppointmentClick}
                    index={index}
                    appointment={appointment}
                  />
                );
              }
              return null;
            })
            .filter((d) => {
              if (Boolean(d)) {
                count++;
                return true;
              }
            })
            .slice(0, 2)}
          {count > 2 && (
            <Button
              variant="none"
              className="text-sm w-full text-gray-500 cursor-pointer flex justify-end mt-1 hover:bg-gray-200 !px-2 rounded-md !p-1 "
              title={`+${count - 2} more...`}
            />
          )}
        </div>
      </div>
    );
  });
};

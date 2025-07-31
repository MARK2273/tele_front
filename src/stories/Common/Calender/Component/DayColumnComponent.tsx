import React from 'react';
import type { DayColumnInterface } from '../types';
import TimeSlotCell from './TimeSlotCell';
import moment from 'moment-timezone';
import { isSameDay } from '../commanFunction';

const DayColumn = React.memo(
  ({
    data,
    dayIndex,
    timeLine,
    selection,
    view,
    timeZone,
    onAppointmentClick,
    onAvailableSlotClick,
    onMouseDown,
    onMouseEnter,
    onMouseOver,
    onConfirmSelection,
    setSelection,
    slotSize,
    timeInterval,
    appointmentLookup,
    setRemoveSlots,
    findAvailableSlotForTimeSlot,
    findAppointmentForSlot,
    isSlotAvailable,
    handleSelectionCleaner,
    handleRemoveSelectedSlot,
    isPast,
    removeSlot,
  }: DayColumnInterface) => {
    return (
      <div draggable={false} className="border-r flex flex-col border-gray-200">
        {timeLine.map((time, slotIndex) => {
          // Use the flexible lookup function to find any appointment that overlaps with this slot
          const slotMoment = moment.tz(
            `${data.date} ${time.timeString}`,
            'YYYY-MM-DD HH:mm',
            timeZone
          );

          const appointstartTime = findAppointmentForSlot(
            data.date,
            slotMoment
          );
          // const availableSlotData = findAvailableSlotForTimeSlot(
          //   data.date,
          //   slotMoment
          // );

          const isMarkedAvailableSlot = isSlotAvailable(data.date, slotMoment);
          const availableSlotTime = isMarkedAvailableSlot
            ? findAvailableSlotForTimeSlot(
                data.date,
                slotMoment
              )?.slotMoment?.format()
            : undefined;
          let result = 0;
          let isValidDateSync = false;

          if (appointstartTime?.startTime) {
            const appointmentDate = moment.tz(
              appointstartTime.startTime,
              timeZone
            );
            isValidDateSync = isSameDay(appointmentDate, data.date);

            if (isValidDateSync) {
              const start = moment.tz(appointstartTime.startTime, timeZone);
              const end = moment.tz(appointstartTime.endTime, timeZone);
              const diffInMinutes = end.diff(start, 'minutes');
              // Calculate result as ratio of appointment duration to slot size
              result = diffInMinutes / timeInterval;
            }
          }

          const isSelected =
            selection.dayIndex.includes(dayIndex) &&
            selection.startIndex !== null &&
            selection.endIndex !== null &&
            slotIndex >= Math.min(selection.startIndex, selection.endIndex) &&
            slotIndex <= Math.max(selection.startIndex, selection.endIndex);

          return (
            <TimeSlotCell
              removeSlot={removeSlot}
              key={`${slotIndex}-${dayIndex}`}
              slotIndex={slotIndex}
              dayIndex={dayIndex}
              time={time}
              data={data}
              isPast={isPast}
              handleRemoveSelectedSlots={handleRemoveSelectedSlot}
              handleSelectionCleaner={handleSelectionCleaner}
              availableSlotTime={availableSlotTime}
              appointstartTime={appointstartTime}
              isValidDateSync={isValidDateSync}
              result={result}
              isSelected={isSelected}
              isMarkedAvailableSlot={!appointstartTime && isMarkedAvailableSlot}
              selection={selection}
              view={view}
              setRemoveSlots={setRemoveSlots}
              timeLine={timeLine}
              onAppointmentClick={onAppointmentClick}
              onAvailableSlotClick={onAvailableSlotClick}
              onMouseDown={onMouseDown}
              onMouseEnter={onMouseEnter}
              onMouseOver={onMouseOver}
              onConfirmSelection={onConfirmSelection}
              setSelection={setSelection}
              slotSize={slotSize}
              timeInterval={timeInterval}
              timeZone={timeZone}
            />
          );
        })}
      </div>
    );
  }
);

export default DayColumn;

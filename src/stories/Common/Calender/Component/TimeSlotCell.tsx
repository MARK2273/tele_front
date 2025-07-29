import React, { useMemo } from 'react';
import { MODECONSTANT, type TimeSlotCellInterface } from '../types';
import { AppointmentCard } from './AppointmentCard';
import { AvailableSlotCard } from './AvailableSlotCard';
import { AvileablSlotBookingButton } from './AvileablSlotBookingButton';
import { SelecteSlotRangTimeInfo } from './SelecteSlotRangTimeInfo';
import moment from 'moment-timezone';

const TimeSlotCell = React.memo(
  ({
    slotIndex,
    dayIndex,
    time,
    data,
    appointstartTime,
    isValidDateSync,
    result,
    isSelected,
    isMarkedAvailableSlot,
    availableSlotTime, // Add this prop to pass the actual available slot time
    selection,
    view,
    timeLine,
    onAppointmentClick,
    onAvailableSlotClick, // Add this prop for available slot clicks
    onMouseDown,
    onMouseEnter,
    onMouseOver,
    onConfirmSelection,
    setSelection,
    slotSize,
    timeInterval,
    setRemoveSlots,
    removeSlot,
    handleSelectionCleaner,
    timeZone,
  }: TimeSlotCellInterface) => {
    const hasAppointment = appointstartTime && isValidDateSync;

    // Check if this is the slot where the appointment should be rendered
    const shouldRenderAppointment = useMemo(() => {
      if (!hasAppointment) return false;

      const appointmentStart = moment.tz(appointstartTime.startTime, timeZone);
      const slotStart = moment.tz(
        `${data.date} ${time.timeString}`,
        'YYYY-MM-DD HH:mm',
        timeZone
      );
      const slotEnd = slotStart.clone().add(timeInterval, 'minutes');

      return (
        appointmentStart.isSameOrAfter(slotStart) &&
        appointmentStart.isBefore(slotEnd)
      );
    }, [
      hasAppointment,
      appointstartTime,
      data.date,
      time.timeString,
      timeInterval,
      timeZone,
    ]);

    // Check if this is the slot where the available slot should be rendered
    const shouldRenderAvailableSlot = useMemo(() => {
      if (!isMarkedAvailableSlot || !availableSlotTime) {
        return false;
      }

      const availableSlotMoment = moment.tz(availableSlotTime, timeZone);
      const slotStart = moment.tz(
        `${data.date} ${time.timeString}`,
        'YYYY-MM-DD HH:mm',
        timeZone
      );
      const slotEnd = slotStart.clone().add(timeInterval, 'minutes');

      const shouldRender =
        availableSlotMoment.isSameOrAfter(slotStart) &&
        availableSlotMoment.isBefore(slotEnd);

      return shouldRender;
    }, [
      isMarkedAvailableSlot,
      availableSlotTime,
      data.date,
      time.timeString,
      timeInterval,
      timeZone,
    ]);

    return (
      <div
        id={`${slotIndex}-${dayIndex}`}
        draggable={false}
        style={{ height: slotSize }}
        className={`!p-0 !outline-none w-full cursor-pointer m-0 relative ${
          isSelected && !isMarkedAvailableSlot && !removeSlot.isSelecting
            ? 'bg-white border-b border-gray-200 '
            : 'bg-[#FAF0DC] border-b border-gray-200'
        }`}
        onMouseOver={onMouseOver(dayIndex)}
        onMouseDown={onMouseDown(dayIndex, slotIndex, Boolean(hasAppointment))}
        onMouseEnter={onMouseEnter(dayIndex, slotIndex)}
      >
        {/* Render appointment card if needed */}
        {hasAppointment && shouldRenderAppointment && (
          <AppointmentCard
            onClick={onAppointmentClick}
            index={dayIndex}
            appointment={appointstartTime}
            resultHeight={result}
            isAbsolute={true}
            isDayView={view === MODECONSTANT.DAY || view === MODECONSTANT.WEEK}
            timeZone={timeZone}
            timeInterval={timeInterval}
            slotSize={slotSize}
            currentSlotTime={time.timeString}
          />
        )}

        {/* Render available slot card if needed */}
        {isMarkedAvailableSlot &&
          shouldRenderAvailableSlot &&
          availableSlotTime && (
            <AvailableSlotCard
              isSelected={isSelected}
              dayIndex={dayIndex}
              removeSlot={removeSlot}
              slotIndex={slotIndex}
              setRemoveSlots={setRemoveSlots}
              slotTime={availableSlotTime}
              onSlotClick={onAvailableSlotClick}
              timeZone={timeZone}
              handleSelectionCleaner={handleSelectionCleaner}
              timeInterval={timeInterval}
              slotSize={slotSize}
              currentSlotTime={time.timeString}
              isDayView={
                view === MODECONSTANT.DAY || view === MODECONSTANT.WEEK
              }
            />
          )}

        {/* Selection UI elements */}
        {selection.endIndex === slotIndex &&
          !removeSlot.isSelecting &&
          selection.dayIndex[selection.dayIndex?.length - 1] === dayIndex &&
          !isMarkedAvailableSlot && (
            <AvileablSlotBookingButton
              isMarkedAvailableSlot={isMarkedAvailableSlot}
              handleConfirmSelection={onConfirmSelection}
              handleSelectionCleaner={handleSelectionCleaner}
            />
          )}
        {selection.endIndex === slotIndex &&
          selection.dayIndex[selection.dayIndex?.length - 1] === dayIndex &&
          isMarkedAvailableSlot && (
            <AvileablSlotBookingButton
              isMarkedAvailableSlot={isMarkedAvailableSlot}
              handleConfirmSelection={onConfirmSelection}
              handleSelectionCleaner={handleSelectionCleaner}
            />
          )}
        {/*  selection info like time range selected or make it avilble */}
        {selection.startIndex === slotIndex &&
          (selection.startIndex !== selection.endIndex ||
            selection.dayIndex.length > 1) &&
          selection.dayIndex[0] === dayIndex &&
          !isMarkedAvailableSlot && (
            <SelecteSlotRangTimeInfo
              timeLine={timeLine}
              selection={selection}
              slotIndex={slotIndex}
            />
          )}
      </div>
    );
  }
);

export default TimeSlotCell;

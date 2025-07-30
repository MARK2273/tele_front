import React, { memo, useMemo } from 'react';
import moment from 'moment-timezone';
import { AvileablSlotBookingButton } from './AvileablSlotBookingButton';

interface SelectionState {
  isSelecting: boolean;
  dayIndex: number[];
  startIndex: number | null;
  endIndex: number | null;
  startDateTime?: string;
  endDateTime?: string;
}

interface AvailableSlotCardProps {
  slotTime: string; // The available slot time (ISO format)
  onSlotClick?: (slotTime: string) => void;
  timeZone?: string;
  timeInterval: number;
  slotSize: number;
  currentSlotTime: string; // Current timeline slot time (HH:mm format)
  isDayView?: boolean;
  customStyle?: React.CSSProperties;
  className?: string;
  setRemoveSlots: React.Dispatch<React.SetStateAction<SelectionState>>;
  dayIndex: number;
  slotIndex: number;
  removeSlot: SelectionState;
  isSelected: boolean;
  handleSelectionCleaner: () => void;
  handleRemoveSelectedSlot: () => void;
  availableSlotData?: unknown; // Add this if it's used elsewhere
}

const AvailableSlotCardComponent: React.FC<AvailableSlotCardProps> = memo(
  ({
    slotIndex,
    slotTime,
    onSlotClick,
    timeZone = moment.tz.guess(),
    timeInterval,
    slotSize,
    currentSlotTime,
    isDayView = false,
    customStyle = {},
    setRemoveSlots,
    className = '',
    removeSlot,
    dayIndex,
    isSelected,
    handleSelectionCleaner,
    handleRemoveSelectedSlot,
  }) => {
    // Calculate precise positioning and height for available slot
    const positionAndSize = useMemo(() => {
      // Parse the available slot time (should be ISO format from findAvailableSlotForTimeSlot)
      const availableSlotMoment = moment.tz(slotTime, timeZone);

      // Calculate top offset from the available slot time within the current timeline slot
      let topOffset = 0;
      if (currentSlotTime) {
        // Create slot start time using the same date as the available slot
        const slotDate = availableSlotMoment.format('YYYY-MM-DD');
        const slotStart = moment.tz(
          `${slotDate} ${currentSlotTime}`,
          'YYYY-MM-DD HH:mm',
          timeZone
        );

        // Calculate minutes from slot start to available slot start
        const minutesFromSlotStart = availableSlotMoment.diff(
          slotStart,
          'minutes'
        );

        // console.log('Position calculation:', {
        //   slotDate,
        //   slotStart: slotStart.format(),
        //   availableSlot: availableSlotMoment.format(),
        //   minutesFromSlotStart,
        // });

        // Convert to pixels
        const pixelsPerMinute = slotSize / timeInterval;
        topOffset = Math.max(0, minutesFromSlotStart * pixelsPerMinute);
      }

      // Available slots typically span the duration of one timeInterval
      const pixelsPerMinute = slotSize / timeInterval;
      const height = timeInterval * pixelsPerMinute; // Full slot height by default

      return {
        topOffset,
        height,
      };
    }, [slotTime, timeZone, currentSlotTime, timeInterval, slotSize]);

    const displayTime = useMemo(() => {
      return moment.tz(slotTime, timeZone).format('hh:mm A');
    }, [slotTime, timeZone]);

    const containerStyle: React.CSSProperties = {
      height: `${positionAndSize.height}px`,
      top: `${positionAndSize.topOffset}px`,
      ...customStyle,
    };

    const containerClass = [
      '!bg-white user-select:none border-b border-gray-200',
      'text-sm cursor-pointer',
      'absolute w-full z-[400]',
      ' transition-colors',
      'flex flex-col justify-center',
      isDayView && 'flex-wrap gap-1',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleClick = () => {
      console.log('Available slot clicked:', slotTime);
      if (onSlotClick) {
        onSlotClick(slotTime);
      }
    };

    return (
      <div
        onMouseDown={() => {
          if (isSelected) return;
          setRemoveSlots({
            isSelecting: true,
            dayIndex: [dayIndex],
            startIndex: slotIndex,
            startDateTime: slotTime,
            endDateTime: slotTime,
            endIndex: slotIndex,
          });
        }}
        onMouseOver={(e) => {
          if (isSelected) return;
          if (e.buttons === 1) {
            setRemoveSlots((prev: SelectionState) => {
              const start = prev.dayIndex[0];
              const newList = Array.from(
                new Set([...prev.dayIndex, dayIndex])
              ).filter((m: number) => dayIndex >= m && start <= m);

              return {
                ...prev,
                dayIndex: newList,
                endIndex: slotIndex,
                endDateTime: slotTime,
              };
            });
          }
        }}
        onMouseUp={() => {
          if (isSelected) return;
          setRemoveSlots((prev: SelectionState) => ({
            ...prev,
            endIndex: slotIndex,
            endDateTime: slotTime,
          }));
        }}
        draggable={false}
        style={containerStyle}
        className={containerClass}
        onClick={handleClick}
        title={`Available slot at ${displayTime}`}
      >
        {removeSlot.dayIndex[0] <= dayIndex &&
          removeSlot.startIndex !== null &&
          removeSlot.endIndex !== null &&
          removeSlot.startIndex <= slotIndex &&
          removeSlot.endIndex >= slotIndex &&
          removeSlot.startDateTime &&
          removeSlot.endDateTime &&
          moment(slotTime).isSameOrAfter(moment(removeSlot.startDateTime)) &&
          moment(slotTime).isSameOrBefore(moment(removeSlot.endDateTime)) && (
            <div
              draggable={false}
              className="text-[10px] w-full h-full bg-amber-200 relative select-none text-center opacity-80"
            >
              {removeSlot.endIndex === slotIndex &&
                removeSlot.dayIndex[removeSlot.dayIndex.length - 1] ===
                  dayIndex && (
                  <AvileablSlotBookingButton
                    handleConfirmSelection={handleRemoveSelectedSlot}
                    handleSelectionCleaner={handleSelectionCleaner}
                  />
                )}

              {removeSlot.startIndex === slotIndex &&
                removeSlot.dayIndex[0] === dayIndex && (
                  <span draggable={false} className="text-[10px]">
                    remove all the selected slots!
                  </span>
                )}
            </div>
          )}
      </div>
    );
  }
);

AvailableSlotCardComponent.displayName = 'AvailableSlotCard';
export const AvailableSlotCard = AvailableSlotCardComponent;

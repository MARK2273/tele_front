import React, { memo, useMemo } from 'react';
import moment from 'moment-timezone';
import { AvileablSlotBookingButton } from './AvileablSlotBookingButton';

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
  setRemoveSlots: any;
  dayIndex: number;
  slotIndex: number;
  removeSlot: any;
  isSelected: boolean;
  handleSelectionCleaner: () => void;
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
        onMouseDown={(e) => {
          if (isSelected) return;
          console.log('first');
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
          if (e.buttons == 1) {
            setRemoveSlots((prev: any) => ({
              ...prev,
              dayIndex: [...prev.dayIndex, dayIndex],
              endIndex: slotIndex,
              endDateTime: slotTime,
            }));
          }
        }}
        onMouseUp={(e) => {
          if (isSelected) return;
          setRemoveSlots((prev: any) => ({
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
          removeSlot.startIndex <= slotIndex &&
          removeSlot.endIndex >= slotIndex &&
          moment(slotTime).isSameOrAfter(moment(removeSlot.startDateTime)) &&
          moment(slotTime).isSameOrBefore(moment(removeSlot.endDateTime)) && (
            <div className="text-[10px] w-full h-full bg-amber-200 relative select-none text-center opacity-80">
              {removeSlot.endIndex === slotIndex &&
                removeSlot.dayIndex[removeSlot.dayIndex.length - 1] ===
                  dayIndex && (
                  <AvileablSlotBookingButton
                    handleConfirmSelection={() => console.log('first')}
                    handleSelectionCleaner={handleSelectionCleaner}
                  />
                )}

              {removeSlot.startIndex === slotIndex &&
                removeSlot.dayIndex[0] === dayIndex && (
                  <span className="text-[10px]">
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

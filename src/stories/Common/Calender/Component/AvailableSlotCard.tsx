import React, { memo, useMemo } from 'react';
import moment from 'moment-timezone';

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
}

const AvailableSlotCardComponent: React.FC<AvailableSlotCardProps> = memo(
  ({
    slotTime,
    onSlotClick,
    timeZone = moment.tz.guess(),
    timeInterval,
    slotSize,
    currentSlotTime,
    isDayView = false,
    customStyle = {},
    className = '',
  }) => {
    // Calculate precise positioning and height for available slot
    const positionAndSize = useMemo(() => {
      console.log('Available Slot Card - Debug Info:', {
        slotTime,
        currentSlotTime,
        timeInterval,
        slotSize,
      });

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

        console.log('Position calculation:', {
          slotDate,
          slotStart: slotStart.format(),
          availableSlot: availableSlotMoment.format(),
          minutesFromSlotStart,
        });

        // Convert to pixels
        const pixelsPerMinute = slotSize / timeInterval;
        topOffset = Math.max(0, minutesFromSlotStart * pixelsPerMinute);
      }

      // Available slots typically span the duration of one timeInterval
      const pixelsPerMinute = slotSize / timeInterval;
      const height = timeInterval * pixelsPerMinute; // Full slot height by default

      console.log('Final positioning:', { topOffset, height });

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
      '!bg-white user-select:none',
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
        draggable={false}
        style={containerStyle}
        className={containerClass}
        onClick={handleClick}
        title={`Available slot at ${displayTime}`}
      >
        {/* <div className="text-[10px] user-select:none text-center opacity-80">{displayTime}</div> */}
      </div>
    );
  }
);

AvailableSlotCardComponent.displayName = 'AvailableSlotCard';
export const AvailableSlotCard = AvailableSlotCardComponent;

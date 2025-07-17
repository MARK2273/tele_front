import React, { memo, useEffect, useMemo } from "react";
import type { Appointment, } from "../types";
import moment from 'moment-timezone'

const AppointmentCardComponent: React.FC<AppointmentCardProps> = memo(({
  appointment,
  index,
  onClick,
  resultHeight,
  isAbsolute = false,
  isDayView = false,
  timeZone = moment.tz.guess(),
  timeInterval = 60,
  slotSize = 30,
  currentSlotTime,
}) => {

  const {
    color = "bg-amber-300",
    title,
    client,
    startTime,
    endTime,
  } = appointment;

  const timeRange = useMemo(() => {
    return `${moment.tz(startTime, timeZone).format("hh:mm A")} - ${moment.tz(endTime, timeZone).format("hh:mm A")}`;
  }, [startTime, endTime, timeZone]);

  // Calculate precise positioning and height
  const positionAndSize = useMemo(() => {
    const appointmentStart = moment.tz(startTime, timeZone);
    const appointmentEnd = moment.tz(endTime, timeZone);

    // Calculate appointment duration in minutes
    const durationMinutes = appointmentEnd.diff(appointmentStart, 'minutes');
    console.log(durationMinutes, 'appoing', appointment.title)

    // Calculate height based on duration and actual slot size
    const pixelsPerMinute = slotSize / timeInterval;
    const calculatedHeight = durationMinutes * pixelsPerMinute;

    // Calculate top offset from the appointment start time within the current slot
    let topOffset = 0;
    if (currentSlotTime) {
      // Parse current slot time as today's date + time for comparison
      const today = moment.tz(timeZone).format('YYYY-MM-DD');
      const slotStart = moment.tz(`${today} ${currentSlotTime}`, 'YYYY-MM-DD HH:mm', timeZone);

      // Get appointment start time for same date
      const appointmentStartToday = appointmentStart.clone()
        .year(slotStart.year())
        .month(slotStart.month())
        .date(slotStart.date());

      // Calculate minutes from slot start to appointment start
      const minutesFromSlotStart = appointmentStartToday.diff(slotStart, 'minutes');

      // Convert to pixels, ensuring we don't go negative
      topOffset = Math.max(0, minutesFromSlotStart * pixelsPerMinute);
    }

    return {
      topOffset,
      height: calculatedHeight,
      durationMinutes
    };
  }, [startTime, endTime, timeZone, currentSlotTime, timeInterval, slotSize]);

  const containerStyle: React.CSSProperties = {
    ...(positionAndSize.height < (slotSize * 2) // If less than 2 time slots
      ? {
        height: `${!isDayView ? 60 : positionAndSize.height}px`,
        fontSize: "9px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0 0.5rem",
      }
      : {
        height: `${!isDayView ? 60 : positionAndSize.height}px`,
        fontSize: 13
      }),
    ...(isAbsolute && {
      top: `${positionAndSize.topOffset}px`,
    })
  };

  const containerClass = [
    color,
    "rounded-md px-2 py-1 text-white cursor-pointer relative",
    isAbsolute && "absolute w-full z-[500] ",
    isDayView && "flex flex-wrap gap-3",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      key={"appointment-card" + timeRange}
      id="appointment-card"
      draggable={false}
      style={containerStyle}
      className={containerClass}
      onClick={(e) => onClick(e, appointment)}
    >
      <div className={`${positionAndSize.height < (slotSize * 2) ? "font-bold" : "font-semibold"}`}>
        {title}
      </div>
      <div className="opacity-90">{client}</div>
      <div className="opacity-80">{timeRange}</div>
    </div>
  );
}, areAppointmentListsEqual);

function areAppointmentListsEqual(
  prevProps: AppointmentCardProps,
  nextProps: AppointmentCardProps
): boolean {
  const prev = prevProps.appointment;
  const next = nextProps.appointment;

  // Check if appointments are the same object or have same properties
  if (prev === next) return true;

  // Compare key properties
  return (
    prev.id === next.id &&
    prev.startTime === next.startTime &&
    prev.endTime === next.endTime &&
    prev.title === next.title &&
    prev.client === next.client &&
    prev.color === next.color &&
    prevProps.timeInterval === nextProps.timeInterval &&
    prevProps.slotSize === nextProps.slotSize &&
    prevProps.currentSlotTime === nextProps.currentSlotTime
  );
}

export const AppointmentCard = AppointmentCardComponent;
AppointmentCard.displayName = "AppointmentCard";

// Updated types - add these to your types file
interface AppointmentCardProps {
  appointment: Appointment;
  index: number;
  onClick: (e: React.MouseEvent, appointment: Appointment) => void;
  resultHeight?: number;
  isAbsolute?: boolean;
  isDayView?: boolean;
  timeZone?: string;
  timeInterval?: number; // Add this
  slotSize?: number; // Add this
  currentSlotTime?: string; // Add this - format: "HH:mm" or moment-compatible time
}
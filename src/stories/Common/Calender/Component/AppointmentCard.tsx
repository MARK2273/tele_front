import React, { memo, useEffect, useMemo } from "react";
import type { AppointmentCardProps } from "../types";
import moment from 'moment-timezone'
import { useRenderInfo } from "@uidotdev/usehooks";

const AppointmentCardComponent: React.FC<AppointmentCardProps> = memo(({
  appointment,
  index,
  onClick,
  resultHeight,
  isAbsolute = false,
  isDayView = false,
  timeZone = moment.tz.guess(),
}) => {

  const info: any = useRenderInfo("AppointmentCardComponent");
  useEffect(() => {
    if (info.renderCount > 10) {
      console.warn("App is rendering too many times!");
    }
  }, [info.renderCount]);

  const {
    color = "bg-amber-300",
    title,
    client,
    startTime,
    endTime,
  } = appointment;

  const timeRange = useMemo(() => {
    return `${moment.tz(startTime, timeZone).format("hh:mm A")} - ${moment.tz(endTime, timeZone).format("hh:mm A")}`;
  }, [startTime, endTime]);

  const containerStyle: React.CSSProperties =
    resultHeight && resultHeight < 2
      ? {
        height: `${30 * resultHeight}px`,
        fontSize: "9px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0 0.5rem",
      }
      : resultHeight
        ? { height: `${30 * resultHeight}px`, fontSize: 13 }
        : {};

  const containerClass = [
    color,
    "rounded-md px-2 py-1 text-white text-sm cursor-pointer relative",
    isAbsolute && "absolute w-full z-[500] top-0 items-center shadow-md",
    isDayView && "flex flex-wrap gap-3",
  ]
    .filter(Boolean)
    .join(" ");

  return (<>
    <div
      key={"appointment-card" + timeRange}
      id="appointment-card"
      draggable={false}
      style={containerStyle}
      className={containerClass}
      onClick={(e) => onClick(e, appointment)}
    >
      <div className={`${resultHeight && resultHeight < 2 ? "font-bold" : "font-semibold"}`}>{title}</div>
      <div className="opacity-90 ">{client}</div>
      <div className="opacity-80">{timeRange}</div>
    </div>
  </>
  );
}, areAppointmentListsEqual)


function areAppointmentListsEqual(
  prevProps: AppointmentCardProps,
  nextProps: AppointmentCardProps
): boolean {
  const prev = prevProps.appointment
  const next = nextProps.appointment

  if (prev.length !== next.length) return false;
  let skiprender = false
  for (let ele in prev) {
    if (prev[ele] !== next[ele]) {
      skiprender = false
    } else {
      skiprender = true
    }
  }
  return skiprender
}
export const AppointmentCard = AppointmentCardComponent
AppointmentCard.displayName = "AppointmentCard";

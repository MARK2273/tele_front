import { memo } from "react";
import type { AppointmentCardProps } from "../types";

export const AppointmentCard: React.FC<AppointmentCardProps> = memo(({
    appointment,
    index,
    onClick,
    resultHeight,
    isAbsolute = false,
    isDayView = false,
}) => {
    const {
        color = "bg-amber-300",
        title,
        client,
        startTime,
        endTime,
    } = appointment;

    const timeRange = `${new Date(startTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    })} - ${new Date(endTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    })}`;

    // style for height + layout if height is small
    const containerStyle: React.CSSProperties = resultHeight && resultHeight < 2 ? {
        height: `${30 * resultHeight}px`,
        fontSize: "10px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0 0.5rem",
    } : { height: resultHeight ? `${30 * resultHeight}px` : undefined, };

    const containerClass = `
    ${color}
    ${isAbsolute ? "absolute w-full z-[999] top-0 items-center shadow-md" : ""}
    ${isDayView ? "flex flex-wrap gap-3" : ""}
    rounded-md px-2 py-1 text-white text-sm cursor-pointer
  `;

    return (
        <div
            key={index}
            draggable={false}
            style={containerStyle}
            className={containerClass.trim()}
            onClick={() => onClick(appointment)}
        >
            <div className={`${resultHeight && resultHeight < 2 ? 'font-bold' : 'font-semibold'} `}>{title}</div>
            <div className=" opacity-90">{client}</div>
            <div className="opacity-80">{timeRange}</div>
        </div>
    );
});

import React, { useEffect } from "react";
import type { DayColumnInterface } from "../types";
import TimeSlotCell from "./TimeSlotCell";
import moment from 'moment-timezone'
import { isSameDay } from "../commanFunction";
import { useRenderInfo } from "@uidotdev/usehooks";

const DayColumn = React.memo(({
    data,
    dayIndex,
    timeLine,
    appointmentLookup,
    availableSlotsLookup,
    selection,
    view,
    timeZone,
    onAppointmentClick,
    onMouseDown,
    onMouseEnter,
    onMouseOver,
    onConfirmSelection,
    setSelection,
    slotSize,
}: DayColumnInterface) => {
    const info: any = useRenderInfo("DayColumeCompoent");

    useEffect(() => {
        if (info.renderCount > 10) {
            console.warn("App is rendering too many times!");
        }
    }, [info.renderCount]);


    return (
        <div className="border-r flex flex-col border-gray-200">
            {timeLine.map((time, slotIndex) => {

                // Use lookup for better performance
                const appointmentKey = `${data.date}-${time.timeString}`;
                const appointstartTime = appointmentLookup.get(appointmentKey);
                const isMarkedAvailableSlot = availableSlotsLookup.has(appointmentKey);


                let result = 0;
                let isValidDateSync = false;

                if (appointstartTime?.startTime) {
                    const appointmentDate = moment.tz(appointstartTime.startTime, timeZone);
                    isValidDateSync = isSameDay(appointmentDate, data.date);

                    if (isValidDateSync) {
                        const start = moment.tz(appointstartTime.startTime, timeZone);
                        const end = moment.tz(appointstartTime.endTime, timeZone);
                        const diffInSeconds = (end.valueOf() - start.valueOf()) / 1000;
                        result = diffInSeconds / (30 * 60);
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
                        key={`${slotIndex}-${dayIndex}`}
                        slotIndex={slotIndex}
                        dayIndex={dayIndex}
                        time={time}
                        data={data}
                        appointstartTime={appointstartTime}
                        isValidDateSync={isValidDateSync}
                        result={result}
                        isSelected={isSelected}
                        isMarkedAvailableSlot={isMarkedAvailableSlot}
                        selection={selection}
                        view={view}
                        timeLine={timeLine}
                        onAppointmentClick={onAppointmentClick}
                        onMouseDown={onMouseDown}
                        onMouseEnter={onMouseEnter}
                        onMouseOver={onMouseOver}
                        onConfirmSelection={onConfirmSelection}
                        setSelection={setSelection}
                        slotSize={slotSize}
                    />
                );
            })}
        </div>
    );
});

export default DayColumn
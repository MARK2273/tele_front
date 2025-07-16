import React from "react";
import { MODECONSTANT, type TimeSlotCellInterface } from "../types";
import { AppointmentCard } from "./AppointmentCard";
import { AvileablSlotBookingButton } from "./AvileablSlotBookingButton";
import { SelecteSlotRangTimeInfo } from "./SelecteSlotRangTimeInfo";
import { AppointmentDetailsPopup } from "./AppointmentPopUp";

// Separate component for time slot cells
const TimeSlotCell = React.memo(({
    slotIndex,
    dayIndex,
    time,
    data,
    appointstartTime,
    isValidDateSync,
    result,
    isSelected,
    isMarkedAvailableSlot,
    selection,
    view,
    timeLine,
    onAppointmentClick,
    onMouseDown,
    onMouseEnter,
    onMouseOver,
    onConfirmSelection,
    setSelection,
    slotSize
}: TimeSlotCellInterface) => {
    const hasAppointment = appointstartTime && isValidDateSync;

    return (
        <div
            id={`${slotIndex}-${dayIndex}`}
            draggable={false}
            style={{ height: slotSize }}
            className={`!p-0 !outline-none w-full cursor-pointer m-0 relative ${isSelected || isMarkedAvailableSlot
                ? 'bg-white'
                : 'bg-[#FAF0DC] border-b border-gray-200'
                } ${hasAppointment ? '' : ''}`}
            onMouseOver={onMouseOver(dayIndex)}
            onMouseDown={onMouseDown(dayIndex, slotIndex, Boolean(hasAppointment))}
            onMouseEnter={onMouseEnter(dayIndex, slotIndex)}
        >
            {hasAppointment && (
                <AppointmentCard
                    onClick={onAppointmentClick}
                    index={dayIndex}
                    appointment={appointstartTime}
                    resultHeight={result}
                    isAbsolute={true}
                    isDayView={view === MODECONSTANT.DAY}
                />
            )}
            {selection.endIndex === slotIndex &&
                selection.dayIndex[selection.dayIndex?.length - 1] === dayIndex &&
                !isMarkedAvailableSlot && (
                    <AvileablSlotBookingButton
                        handleConfirmSelection={onConfirmSelection}
                        setSelection={setSelection}
                    />
                )}
            {selection.startIndex === slotIndex &&
                (selection.startIndex !== selection.endIndex || selection.dayIndex.length > 1) &&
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
});

export default TimeSlotCell
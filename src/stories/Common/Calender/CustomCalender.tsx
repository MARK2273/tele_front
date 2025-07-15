import { useCallback, useEffect, useState } from 'react';
import {
  MODECONSTANT,
  type ActiveMonthData,
  type Appointment,
  type AvailableTimeSlotsPerDay,
  type CalendarCell,
  type CalendarConfig,
  type CalendarProps,
  type SelectionState,
  type TimeSlot,
  type ViewMode,
  type WeekDayData,
} from './types';
import {
  createAppointmentDate,
  generateTimeSlots,
  getCalendarMonthGrid,
  getCurrentWeekDates,
  isSameDay,
  isSameTimeSlot,
} from './commanFunction';
import { CalendarTopBar } from './Component/CalendarTopBar';
import { MonthViewComponent } from './Component/MonthViewComponent';
import { TimeLineComponent } from './Component/TimeLineComponent';
import { CalendarHeader } from './Component/CalendarHeader';

import './calender.css';
import { AppointmentCard } from './Component/AppointmentCard';
import { AvileablSlotBookingButton } from './Component/AvileablSlotBookingButton';
import { SelecteSlotRangTimeInfo } from './Component/SelecteSlotRangTimeInfo';
import moment from 'moment';

const CustomCalendar = ({
  appointments = [],
  availableSlots = [],
  onAppointmentClick,
  onSlotSelect,
  onAvailableSlotSet,
  initialView = 'Week',
  startFromMonday = false,
  timeFormat = '24hr',
  workHours = { start: 0, end: 24 },
  timeZone = moment.tz.guess()
}: CalendarProps) => {
  const [currentCalenderConfig, setCurrentCalenderConfig] =
    useState<CalendarConfig>({
      activeDate: '',
      activeMonth: '',
      activeYear: '',
      activeDay: '',
      activeWeekDay: '',
      Offset: 0,
    });

  const [view, setView] = useState<ViewMode>(initialView);
  const [weekday, setWeekdays] = useState<WeekDayData[]>([]);
  const [timeLine, setTimeLine] = useState<TimeSlot[]>([]);
  const [activeMonth, setActiveMonth] = useState<ActiveMonthData>({
    month: '',
    year: '',
    date: moment(),
  });
  const [month, setMonth] = useState<CalendarCell[][]>([]);
  const [selection, setSelection] = useState<SelectionState>({
    isSelecting: false,
    dayIndex: [],
    startIndex: null,
    endIndex: null,
  });

  useEffect(() => {
    getCurrentWeekDates(
      startFromMonday,
      setWeekdays,
      currentCalenderConfig.Offset,
      view,
      timeZone
    );
    setTimeLine(
      generateTimeSlots(null, workHours.start, workHours.end, timeFormat, 30, timeZone)
    );
  }, [startFromMonday, timeFormat, workHours, view, currentCalenderConfig]);

  useEffect(() => {
    const base = moment.tz(timeZone);
    const updatedDate = base.clone().add(currentCalenderConfig.Offset, 'months');

    const targetMonth = updatedDate.month();
    const targetYear = updatedDate.year();

    setActiveMonth({
      month: updatedDate.format('MMM'), // 'Jan', 'Feb', etc.
      year: updatedDate.format('YYYY'),
      date: updatedDate,
    });
    setMonth(getCalendarMonthGrid(targetYear, targetMonth, timeZone));
    setSelection({
      isSelecting: false,
      dayIndex: [],
      startIndex: null,
      endIndex: null,
    });
  }, [view, currentCalenderConfig]);

  const start: WeekDayData | undefined = weekday[0];
  const end: WeekDayData | undefined = weekday[weekday.length - 1];

  const handleTabChange = useCallback((tab: string) => {
    setView(tab as ViewMode);
    setCurrentCalenderConfig({
      activeDate: '',
      activeMonth: '',
      activeYear: '',
      activeDay: '',
      activeWeekDay: '',
      Offset: 0,
    });
  }, [])

  const handleAppointmentClick = useCallback((appointment: Appointment) => {
    if (onAppointmentClick) {
      onAppointmentClick(appointment);
    }
  }, [])

  // const handleSlotSelection = (
  //   dayIndex: number,
  //   slotIndex: number,
  //   timeString: string
  // ) => {
  //   const selectedDate = weekday[dayIndex]?.date;
  //   if (!selectedDate) return;

  //   const startDateTime = createAppointmentDate(selectedDate, timeString);
  //   const endDateTime =  moment.tz(startDateTime, timeZone);
  //   endDateTime.setMinutes(endDateTime.getMinutes() + 30); // Default 30 minute slot

  //   if (onSlotSelect) {
  //     onSlotSelect({
  //       start: startDateTime,
  //       end: endDateTime,
  //       date: selectedDate,
  //       timeString,
  //     });
  //   }

  //   if (onAvailableSlotSet) {
  //     onAvailableSlotSet({
  //       slottime: startDateTime.toISOString(),
  //       date: selectedDate,
  //       available: true,
  //     });
  //   }
  // };

  const handleConfirmSelection = useCallback(() => {
    if (
      selection.startIndex === null ||
      selection.endIndex === null ||
      selection.dayIndex.length === 0
    )
      return;
    const minIndex = Math.min(selection.startIndex, selection.endIndex);
    const maxIndex = Math.max(selection.startIndex, selection.endIndex);
    const selectedDate = weekday[selection.dayIndex[0]]?.date;
    const endSelectedDate =
      weekday[selection.dayIndex[selection.dayIndex.length - 1]].date;

    if (!selectedDate) return;

    const startDateTime = createAppointmentDate(
      selectedDate,
      timeLine[minIndex]?.timeString || '00:00'
    );
    const endDateTime = createAppointmentDate(
      endSelectedDate,
      timeLine[maxIndex + 1]?.timeString || '23:59'
    );

    const availableTimeSlotsPerDay: AvailableTimeSlotsPerDay[] = [];

    selection.dayIndex.forEach((dayIdx) => {
      const dateStr = weekday[dayIdx]?.date;
      if (!dateStr) return;

      const date = moment.tz(dateStr, timeZone); //  convert to Date

      const slottime: string[] = [];

      for (let i = minIndex; i <= maxIndex; i++) {
        const slotTime = timeLine[i]?.timeString;
        if (slotTime) {
          slottime.push(slotTime); //  collect in array
        }
      }

      availableTimeSlotsPerDay.push({
        date,
        slottime, //  this is now string[]
      });
    });

    if (onSlotSelect) {
      onSlotSelect({
        start: startDateTime,
        end: endDateTime,
        date: selectedDate,
        timeString:
          `${timeLine[minIndex]?.timeString}-${timeLine[maxIndex + 1].timeString}` ||
          '00:00',
        availableTimeSlotsPerDay,
      });
    }

    setSelection({
      isSelecting: false,
      dayIndex: [],
      startIndex: null,
      endIndex: null,
    });
  }, [])

  const appoint = useCallback((time, data) => appointments.find((appointment) => {
    const appointmentDate = moment.tz(appointment.startTime, timeZone);
    let appointmentEndTime = moment.tz(appointment.endTime, timeZone);
    if (appointmentDate.format("hh:mm A").split(" ")[1] == "PM" && appointmentEndTime.format("hh:mm A").split(" ")[1] == "AM") {
      console.log(1)
    }
    return (
      isSameTimeSlot(appointmentDate, time.value) &&
      isSameDay(appointmentDate, data.date)
    );

  }), [appointments,])

  return (
    <div className="w-full min-h-[80vh] border border-gray-200 rounded-md">
      <CalendarTopBar
        view={view}
        activeMonth={activeMonth}
        start={start}
        end={end}
        onTodayClick={() =>
          setCurrentCalenderConfig((prev) => ({
            ...prev,
            Offset: 0,
            activeDate: moment.tz(timeZone),
          }))
        }
        onPrevClick={() =>
          setCurrentCalenderConfig((prev) => ({
            ...prev,
            Offset: prev.Offset - 1,
          }))
        }
        onNextClick={() =>
          setCurrentCalenderConfig((prev) => ({
            ...prev,
            Offset: prev.Offset + 1,
          }))
        }
        onTabChange={handleTabChange}
      />
      <div className="body flex flex-col !h-[80vh] overflow-y-scroll scrollbar-hide">
        <CalendarHeader view={view} weekday={weekday} />
        <div
          className={`calendar-body grid ${view === MODECONSTANT.DAY
            ? '[grid-template-columns:100px_93.5%]'
            : view === MODECONSTANT.MONTH
              ? 'grid-cols-7'
              : '[grid-template-columns:100px_repeat(7,_1fr)]'
            } h-[100vh] overflow-y-scroll scrollbar-hide`}
        >
          {view !== MODECONSTANT.MONTH && (
            <>
              <TimeLineComponent timeLine={timeLine} />
            </>
          )}

          {view !== MODECONSTANT.MONTH &&
            weekday.map((data, dayIndex) => (
              <div
                key={dayIndex}
                className="border-r flex flex-col border-gray-200"
              >
                {timeLine.map((time, slotIndex) => {
                  const appointstartTime: any = appoint(time, data)
                  let result = 0;
                  let isValidDateSync = false;

                  if (appointstartTime?.startTime) {
                    const appointmentDate = moment.tz(appointstartTime.startTime, timeZone)
                    isValidDateSync = isSameDay(appointmentDate, data.date);

                    if (isValidDateSync || true) {
                      let start = moment.tz(appointstartTime.startTime, timeZone);
                      let end = moment.tz(appointstartTime.endTime, timeZone);

                      // if (start.format("hh:mm A").split(" ")[1] == "PM" && end.format("hh:mm A").split(" ")[1] == "AM") {
                      //   end = moment.tz(appointstartTime.startTime, timeZone).endOf('day');
                      // }
                      const diffInSeconds = (end.valueOf() - start.valueOf()) / 1000;

                      result = diffInSeconds / (30 * 60);

                    }

                  }

                  const isSelected =
                    selection.dayIndex.includes(dayIndex) &&
                    selection.startIndex !== null &&
                    selection.endIndex !== null &&
                    slotIndex >=
                    Math.min(selection.startIndex, selection.endIndex) &&
                    slotIndex <=
                    Math.max(selection.startIndex, selection.endIndex);

                  const isMarkedAvailableSlot = availableSlots.some((slot) => {
                    const slotDate = moment.tz(slot.slottime, timeZone);

                    return (
                      isSameTimeSlot(slotDate, time.value) &&
                      isSameDay(slotDate, data.date)
                    );
                  });

                  return (
                    <div
                      key={`${slotIndex}-${dayIndex}`}
                      id={`${slotIndex}-${dayIndex}`}
                      draggable={false}
                      className={`h-[30px] !p-0 !outline-none w-full cursor-pointer m-0 relative ${isSelected || isMarkedAvailableSlot
                        ? 'bg-white'
                        : 'bg-[#FAF0DC] border-b border-gray-200'
                        } ${appointstartTime && isValidDateSync
                          ? 'pointer-events-none'
                          : ''
                        }`}
                      onMouseOver={(e) => {
                        if (e.buttons !== 1) return;
                        const id = e.currentTarget?.id;
                        const indexStr = id?.split('-')[1];
                        const index: number = Number(indexStr);
                        if (isNaN(index as number)) return;

                        setSelection((prev) => {
                          const start = prev.dayIndex[0];
                          const newList = Array.from(
                            new Set([...prev.dayIndex, index])
                          ).filter((m: number) => index >= m && start <= m);

                          return {
                            ...prev,
                            dayIndex: newList,
                          };
                        });
                      }}
                      onMouseDown={(e) => {
                        if (e.buttons !== 1) return;
                        if (appointstartTime && isValidDateSync) {
                          return;
                        }

                        setSelection({
                          isSelecting: true,
                          dayIndex: [dayIndex],
                          startIndex: slotIndex,
                          endIndex: slotIndex,
                        });
                      }}
                      onMouseEnter={(e) => {
                        if (e.buttons !== 1) return;
                        if (
                          selection.isSelecting &&
                          selection.dayIndex?.includes(dayIndex)
                        ) {
                          setSelection((prev) => ({
                            ...prev,
                            endIndex: slotIndex,
                          }));
                        }
                      }}
                    // onMouseUp={() => {
                    //   if (
                    //     !selection.isSelecting &&
                    //     !appointstartTime &&
                    //     !isSelected
                    //   ) {
                    //     handleSlotSelection(
                    //       dayIndex,
                    //       slotIndex,
                    //       time.timeString
                    //     );
                    //   } else if (selection.isSelecting) {
                    //     handleConfirmSelection();
                    //   }
                    // }}
                    >
                      {appointstartTime && isValidDateSync && (
                        <AppointmentCard
                          onClick={handleAppointmentClick}
                          index={dayIndex}
                          appointment={appointstartTime}
                          resultHeight={result}
                          isAbsolute={true}
                          isDayView={view == MODECONSTANT.DAY}
                        />
                      )}
                      {selection.endIndex === slotIndex &&
                        selection.dayIndex[selection.dayIndex?.length - 1] ===
                        dayIndex &&
                        !isMarkedAvailableSlot && (
                          <AvileablSlotBookingButton
                            handleConfirmSelection={handleConfirmSelection}
                            setSelection={setSelection}
                          />
                        )}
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
                })}
              </div>
            ))}
          {view === MODECONSTANT.MONTH && (
            <MonthViewComponent
              month={month}
              appointments={appointments}
              handleAppointmentClick={handleAppointmentClick}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomCalendar;

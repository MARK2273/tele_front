import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  MODECONSTANT,
  type ActiveMonthData,
  type Appointment,
  type AvailableTimeSlotsPerDay,
  type CalendarCell,
  type CalendarConfig,
  type CalendarProps,
  type SelectionState,
  type ViewMode,
  type WeekDayData,
} from './types';
import {
  createAppointmentDate,
  generateTimeSlots,
  getCalendarMonthGrid,
  getCurrentWeekDates,
} from './commanFunction';
import { CalendarTopBar } from './Component/CalendarTopBar';
import { MonthViewComponent } from './Component/MonthViewComponent';
import { TimeLineComponent } from './Component/TimeLineComponent';
import { CalendarHeader } from './Component/CalendarHeader';
import './calender.css';
import moment from 'moment';
import DayColumn from './Component/DayColumnComponent';
import { AppointmentDetailsPopup } from './Component/AppointmentPopUp';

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
  timeInterval = 60,
  timeSlotSize = 30,
  timeZone = moment.tz.guess(),
  displayHourOnly = true,
  userId = '',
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
  const [popupPos, setPopupPos] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [weekday, setWeekdays] = useState<WeekDayData[]>([]);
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
  const [removeSlot, setRemoveSlots] = useState<SelectionState>({
    isSelecting: false,
    dayIndex: [],
    startIndex: null,
    endIndex: null,
    startDateTime: undefined,
    endDateTime: undefined,
  });

  // Memoize timeline generation to avoid recalculating on every render
  const timeLine = useMemo(() => {
    return generateTimeSlots(
      null,
      workHours.start,
      workHours.end,
      timeFormat,
      timeInterval,
      timeZone
    );
  }, [workHours.start, workHours.end, timeFormat, timeZone]);

  // Memoize appointment lookup for better performance
  const appointmentLookup = useMemo(() => {
    const lookup = new Map<string, Appointment[]>();

    appointments.forEach((appointment) => {
      const appointmentStart = moment.tz(appointment.startTime, timeZone);
      const appointmentEnd = moment.tz(appointment.endTime, timeZone);
      const dateKey = appointmentStart.format('YYYY-MM-DD');

      if (!lookup.has(dateKey)) {
        lookup.set(dateKey, []);
      }

      lookup.get(dateKey)!.push({
        ...appointment,
        _startMoment: appointmentStart,
        _endMoment: appointmentEnd,
      });
    });

    return lookup;
  }, [appointments, timeZone]);

  // Memoize available slots lookup
  const availableSlotsLookup = useMemo(() => {
    const lookup = new Map<string, moment.Moment[]>();

    availableSlots.forEach((slot) => {
      const slotMoment = moment.tz(slot.start_time, timeZone);
      const dateKey = slotMoment.format('YYYY-MM-DD');

      if (!lookup.has(dateKey)) {
        lookup.set(dateKey, []);
      }

      lookup.get(dateKey)!.push({ slotMoment, ...slot });
    });
    return lookup;
  }, [availableSlots, timeZone]);

  // Helper function to find appointments that overlap with a time slot
  const findAppointmentForSlot = useCallback(
    (date: string, slotTime: moment.Moment) => {
      const dateAppointments = appointmentLookup.get(date);
      if (!dateAppointments) return null;

      const slotStart = slotTime.clone();
      const slotEnd = slotTime.clone().add(timeInterval, 'minutes');

      return (
        dateAppointments.find((appointment) => {
          const appStart = appointment._startMoment;
          const appEnd = appointment._endMoment;

          // Check if appointment overlaps with this slot
          return appStart?.isBefore(slotEnd) && appEnd?.isAfter(slotStart);
        }) || null
      );
    },
    [appointmentLookup, timeInterval]
  );

  // Helper function to check if a slot is marked as available
  const isSlotAvailable = useCallback(
    (date: string, slotTime: moment.Moment) => {
      const dateSlots = availableSlotsLookup.get(date);
      if (!dateSlots) return false;

      const slotStart = slotTime.clone();
      const slotEnd = slotTime.clone().add(timeInterval, 'minutes');

      return dateSlots.some((availableSlot) => {
        // Check if available slot falls within this time slot

        return (
          availableSlot?.slotMoment?.isSameOrAfter(slotStart) &&
          availableSlot?.slotMoment?.isBefore(slotEnd)
        );
      });
    },
    [availableSlotsLookup, timeInterval]
  );

  // Helper function to find the actual available slot time that falls within a timeline slot
  const findAvailableSlotForTimeSlot = useCallback(
    (date: string, slotTime: moment.Moment) => {
      const dateSlots = availableSlotsLookup.get(date);
      if (!dateSlots) return undefined;

      const slotStart = slotTime.clone();
      const slotEnd = slotTime.clone().add(timeInterval, 'minutes');

      const foundSlot = dateSlots.find((availableSlot) => {
        // Find available slot that falls within this time slot
        return (
          availableSlot?.slotMoment?.isSameOrAfter(slotStart) &&
          availableSlot?.slotMoment?.isBefore(slotEnd)
        );
      });

      return foundSlot ? foundSlot.slotMoment.format() : undefined;
    },
    [availableSlotsLookup, timeInterval]
  );

  // Optimize weekday updates
  useEffect(() => {
    getCurrentWeekDates(
      startFromMonday,
      setWeekdays,
      currentCalenderConfig.Offset,
      view,
      timeZone
    );
  }, [startFromMonday, view, currentCalenderConfig.Offset, timeZone]);

  // Optimize month view updates
  useEffect(() => {
    const base = moment.tz(timeZone);
    const updatedDate = base
      .clone()
      .add(currentCalenderConfig.Offset, 'months');

    const targetMonth = updatedDate.month();
    const targetYear = updatedDate.year();

    setActiveMonth({
      month: updatedDate.format('MMM'),
      year: updatedDate.format('YYYY'),
      date: updatedDate,
    });

    if (view === MODECONSTANT.MONTH) {
      setMonth(getCalendarMonthGrid(targetYear, targetMonth, timeZone));
    }

    setSelection({
      isSelecting: false,
      dayIndex: [],
      startIndex: null,
      endIndex: null,
    });
  }, [view, currentCalenderConfig.Offset, timeZone]);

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
  }, []);

  const handleAppointmentClick = useCallback(
    (e: any, appointment: Appointment) => {
      const rect = e.currentTarget.getBoundingClientRect();

      const popupWidth = 260; // or whatever your popup width is
      const popupHeight = 180; // approximate popup height
      const margin = 10; // space from screen edge

      let top = rect.bottom + window.scrollY;
      let left = rect.left + window.scrollX;

      if (left + popupWidth + margin > window.innerWidth) {
        left = window.innerWidth - popupWidth - margin;
      }

      if (top + popupHeight + margin > window.innerHeight + window.scrollY) {
        top = rect.top + window.scrollY - popupHeight - margin;
      }

      setPopupPos({ top, left });
    },
    [onAppointmentClick]
  );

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

    const availableTimeSlotsPerDay: AvailableTimeSlotsPerDay[] = [];

    selection.dayIndex.forEach((dayIdx) => {
      const dateStr = weekday[dayIdx]?.date;
      if (!dateStr) return;

      const date = moment.tz(dateStr, timeZone);
      const slottime: string[] = [];

      for (let i = minIndex; i <= maxIndex; i++) {
        const slotTime = timeLine[i]?.timeString;
        const startTimeString = timeLine[i]?.timeString;

        availableTimeSlotsPerDay.push({
          therapist_id: userId,
          start_time: moment
            .tz(moment(date).format('YYYY-MM-DD') + ' ' + slotTime, timeZone)
            .format(),
          end_time: moment
            .tz(moment(date).format('YYYY-MM-DD') + ' ' + slotTime, timeZone)
            .add(timeInterval, 'minutes')
            .format(),
          status: 'Available',
        });
      }
    });

    if (onSlotSelect) {
      onSlotSelect(availableTimeSlotsPerDay);
    }

    setSelection({
      isSelecting: false,
      dayIndex: [],
      startIndex: null,
      endIndex: null,
    });
  }, [selection, weekday, timeLine, timeZone, onSlotSelect]);

  // Optimized navigation handlers
  const handleTodayClick = useCallback(() => {
    setCurrentCalenderConfig((prev) => ({
      ...prev,
      Offset: 0,
      activeDate: moment.tz(timeZone).format(),
    }));
  }, [timeZone]);

  const handlePrevClick = useCallback(() => {
    setCurrentCalenderConfig((prev) => ({
      ...prev,
      Offset: prev.Offset - 1,
    }));
  }, []);

  const handleNextClick = useCallback(() => {
    setCurrentCalenderConfig((prev) => ({
      ...prev,
      Offset: prev.Offset + 1,
    }));
  }, []);

  // Optimized mouse event handlers
  const handleMouseDown = useCallback(
    (dayIndex: number, slotIndex: number, hasAppointment: boolean) => {
      return (e: React.MouseEvent) => {
        if (e.buttons !== 1 || hasAppointment) return;

        setSelection({
          isSelecting: true,
          dayIndex: [dayIndex],
          startIndex: slotIndex,
          endIndex: slotIndex,
        });
      };
    },
    []
  );

  const handleMouseEnter = useCallback(
    (dayIndex: number, slotIndex: number) => {
      return (e: React.MouseEvent) => {
        if (e.buttons !== 1) return;
        if (selection.isSelecting && selection.dayIndex?.includes(dayIndex)) {
          setSelection((prev) => ({
            ...prev,
            endIndex: slotIndex,
          }));
        }
      };
    },
    [selection.isSelecting, selection.dayIndex]
  );

  const handleMouseOver = useCallback((dayIndex: number) => {
    // console.log(selection);
    return (e: React.MouseEvent) => {
      if (e.buttons !== 1) return;

      setSelection((prev) => {
        const start = prev.dayIndex[0];
        const newList = Array.from(
          new Set([...prev.dayIndex, dayIndex])
        ).filter((m: number) => dayIndex >= m && start <= m);

        return {
          ...prev,
          dayIndex: newList,
        };
      });
    };
  }, []);

  // Handler for available slot clicks
  const handleAvailableSlotClick = useCallback(
    (slotTime: string) => {
      console.log('Available slot clicked:', slotTime);
      // You can add your custom logic here
      // For example, trigger a booking flow or show a booking modal
      if (onAvailableSlotSet) {
        onAvailableSlotSet(slotTime);
      }
    },
    [onAvailableSlotSet]
  );

  const handleSelectionCleaner = useCallback(() => {
    if (selection.isSelecting) {
      setSelection({
        isSelecting: false,
        dayIndex: [],
        startIndex: null,
        endIndex: null,
        startDateTime: undefined,
        endDateTime: undefined,
      });
    }
    if (removeSlot.isSelecting) {
      setRemoveSlots({
        isSelecting: false,
        dayIndex: [],
        startIndex: null,
        endIndex: null,
        startDateTime: undefined,
        endDateTime: undefined,
      });
    }
  }, [setRemoveSlots, removeSlot.isSelecting, selection.isSelecting]);
  useEffect(() => {
    console.log(removeSlot);
  }, [removeSlot]);
  // useRenderInfoLog()
  return (
    <>
      <div
        draggable={false}
        className="w-full  border border-gray-200 rounded-md"
      >
        <CalendarTopBar
          view={view}
          activeMonth={activeMonth}
          start={start}
          end={end}
          onTodayClick={handleTodayClick}
          onPrevClick={handlePrevClick}
          onNextClick={handleNextClick}
          onTabChange={handleTabChange}
        />
        <div
          draggable={false}
          className="body flex flex-col overflow-y-scroll scrollbar-hide bg-scroll"
        >
          <CalendarHeader view={view} weekday={weekday} />
          <div
            draggable={false}
            className={`calendar-body grid ${
              view === MODECONSTANT.DAY
                ? '[grid-template-columns:100px_93.5%]'
                : view === MODECONSTANT.MONTH
                  ? 'grid-cols-7'
                  : '[grid-template-columns:100px_repeat(7,_1fr)]'
            }  overflow-y-scroll scrollbar-hide [&&::-webkit-scrollbar]-none`}
          >
            {view !== MODECONSTANT.MONTH && (
              <TimeLineComponent
                displayHourOnly={displayHourOnly}
                slotSize={timeSlotSize}
                timeLine={timeLine}
              />
            )}

            {view !== MODECONSTANT.MONTH &&
              weekday.map((data, dayIndex) => (
                <DayColumn
                  key={`${dayIndex}-${data.date}`}
                  data={data}
                  slotSize={timeSlotSize}
                  dayIndex={dayIndex}
                  timeLine={timeLine}
                  findAppointmentForSlot={findAppointmentForSlot}
                  findAvailableSlotForTimeSlot={findAvailableSlotForTimeSlot}
                  isSlotAvailable={isSlotAvailable}
                  selection={selection}
                  setRemoveSlots={setRemoveSlots}
                  removeSlot={removeSlot}
                  view={view}
                  timeInterval={timeInterval}
                  handleRemoveSlot={(d) => console.log(d)}
                  timeZone={timeZone}
                  handleSelectionCleaner={handleSelectionCleaner}
                  onAppointmentClick={handleAppointmentClick}
                  onMouseDown={handleMouseDown}
                  onMouseEnter={handleMouseEnter}
                  onMouseOver={handleMouseOver}
                  onConfirmSelection={handleConfirmSelection}
                  setSelection={setSelection}
                  onAvailableSlotClick={handleAvailableSlotClick}
                />
              ))}

            {view === MODECONSTANT.MONTH && (
              <MonthViewComponent
                timeZone={timeZone}
                month={month}
                appointments={appointments}
                handleAppointmentClick={handleAppointmentClick}
              />
            )}
          </div>
        </div>
      </div>
      {popupPos?.left && (
        <AppointmentDetailsPopup
          appointment={{
            id: 'appt-1',
            title: 'Team Standup',
            client: 'Engineering Team',
            type: 'group',
            startTime: '2025-07-15T09:00:00Z',
            endTime: '2025-07-15T09:30:00Z',
            color: 'bg-blue-500',
            description: 'Daily standup meeting',
            location: 'Conference Room A',
          }}
          position={popupPos}
          onClose={() => setPopupPos(null)}
        />
      )}
    </>
  );
};

export default CustomCalendar;

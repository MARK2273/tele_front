import type { Moment } from 'moment';
import type { ReactElement } from 'react';

export type TimeSlotFormat = '12hr' | '24hr';

export interface TimeSlot {
  label: string;
  hour: number;
  minute: number;
  value: Date;
  timeString: string;
}

export interface CalendarCell {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
}

export interface SelectionState {
  isSelecting: boolean;
  dayIndex: number[];
  startIndex: number | null;
  endIndex: number | null;
  startDateTime?: Moment | string;
  endDateTime?: Moment | string;
  action?: 'REMOVE' | 'CREATE';
}

export interface WeekDayData {
  day: string;
  date: string;
  year: number;
  month: string;
  dateNum: number;
  active: boolean;
}

export interface CalendarConfig {
  activeDate: Moment | string;
  activeMonth: string;
  activeYear: string;
  activeDay: string;
  activeWeekDay: string;
  Offset: number;
}

export interface MonthCellInterface {
  cell: CalendarCell;
  appointments: Appointment[];
  handleAppointmentClick: (
    e: React.SyntheticEvent<EventTarget>,
    appointment: Appointment
  ) => void;
}

export interface ActiveMonthData {
  month: string;
  year: string;
  date: Moment;
}

export interface Appointment {
  id: number | string;
  title: string;
  client: string;
  type: 'individual' | 'group';
  startTime: string;
  endTime: string;
  color: string;
  _startMoment?: Moment; // ADD this for enhanced lookup
  _endMoment?: Moment; // ADD this for enhanced lookup
  [key: string]: any; // Allow additional properties
}

export interface AvailableSlot {
  id?: number | string;
  slottime: string;
  date?: string; // Make optional since we group by date
  available?: boolean; // Make optional
  [key: string]: any; // Allow additional properties
}

export type ViewMode = 'Day' | 'Week' | 'Month';

export type AvailableTimeSlotsPerDay = {
  date: Moment;
  slottime: string[];
};

export interface CalendarProps {
  appointments?: Appointment[];
  availableSlots?: AvailableSlot[];
  onAppointmentClick?: (appointment: Appointment) => void;
  onSlotSelect?: (slot: {
    start: Date;
    end: Date;
    date: string;
    timeString: string;
    availableTimeSlotsPerDay?: AvailableTimeSlotsPerDay[];
  }) => void;
  onAvailableSlotSet?: (slotTime: string) => void; // UPDATED: should be string, not AvailableSlot
  initialView?: ViewMode;
  startFromMonday?: boolean;
  timeFormat?: TimeSlotFormat;
  workHours?: {
    start: number;
    end: number;
  };
  timeZone?: string;
  timeInterval?: number;
  timeSlotSize?: number;
  displayHourOnly?: boolean;
}

export interface CalendarTopBarProps {
  view: ViewMode;
  activeMonth: ActiveMonthData;
  start?: WeekDayData | undefined;
  end?: WeekDayData | undefined;
  onTodayClick: () => void;
  onPrevClick: () => void;
  onNextClick: () => void;
  onTabChange: (tab: string) => void;
}
export interface AppointmentCardProps {
  appointment: Appointment;
  index: number;
  onClick: (e: React.MouseEvent, appointment: Appointment) => void;
  resultHeight?: number;
  isAbsolute?: boolean;
  isDayView?: boolean;
  timeZone?: string;
  timeInterval?: number;
  slotSize?: number;
  currentSlotTime?: string;
}

export interface CalendarHeaderProps {
  view: ViewMode;
  weekday: WeekDayData[];
}

export interface SelecteSlotRangTimeInfoInterface {
  timeLine: TimeSlot[];
  selection: SelectionState;
  slotIndex: number;
}

export interface AvileablSlotBookingButtonInterface {
  handleConfirmSelection: () => void;
  handleSelectionCleaner?: () => void;
}

export interface MonthViewComponentInterface {
  month: CalendarCell[][];
  appointments?: Appointment[];
  handleAppointmentClick: (
    e: React.SyntheticEvent<EventTarget>,
    data: Appointment
  ) => void;
  timeZone?: string;
}

// UPDATED DayColumnInterface
export interface DayColumnInterface {
  data: WeekDayData;
  dayIndex: number;
  timeLine: TimeSlot[];
  removeSlot: SelectionState;
  handleSelectionCleaner: () => void;
  selection: SelectionState;
  setRemoveSlots: React.Dispatch<React.SetStateAction<SelectionState>>;
  handleRemoveSlot: (slot: object) => void;
  view: ViewMode;
  timeZone: string;
  slotSize: number;
  timeInterval: number; // ADD this
  appointmentLookup?: (slotTime: string) => void;
  onAppointmentClick: (
    e: React.SyntheticEvent<EventTarget>,
    appointment: Appointment
  ) => void;
  onAvailableSlotClick?: (slotTime: string) => void;
  onMouseDown: (
    dayIndex: number,
    slotIndex: number,
    hasAppointment: boolean
  ) => (e: React.MouseEvent) => void;
  onMouseEnter: (
    dayIndex: number,
    slotIndex: number
  ) => (e: React.MouseEvent) => void;
  onMouseOver: (dayIndex: number) => (e: React.MouseEvent) => void;
  onConfirmSelection: () => void;
  setSelection: React.Dispatch<React.SetStateAction<SelectionState>>;
  findAppointmentForSlot: (
    date: string,
    slotTime: Moment
  ) => Appointment | null;
  isSlotAvailable: (date: string, slotTime: Moment) => boolean;
  findAvailableSlotForTimeSlot: (
    date: string,
    slotTime: Moment
  ) => string | undefined;
}

// UPDATED TimeSlotCellInterface
export interface TimeSlotCellInterface {
  slotIndex: number;
  dayIndex: number;
  time: TimeSlot;
  handleSelectionCleaner: () => void;
  setRemoveSlots: React.Dispatch<React.SetStateAction<SelectionState>>;
  data: WeekDayData;
  removeSlot: SelectionState;
  appointstartTime?: Appointment | null; // UPDATED: Allow null
  isValidDateSync: boolean;
  result: number;
  isSelected: boolean;
  isMarkedAvailableSlot: boolean;
  availableSlotTime?: string;
  selection: SelectionState;
  view: ViewMode;
  timeLine: TimeSlot[];
  slotSize: number; // CHANGED: Remove optional
  timeInterval: number; // ADD this
  timeZone: string; // ADD this
  onAppointmentClick: (
    e: React.SyntheticEvent<EventTarget>,
    appointment: Appointment
  ) => void;
  onAvailableSlotClick?: (slotTime: string) => void; // ADD this
  onMouseDown: (
    dayIndex: number,
    slotIndex: number,
    hasAppointment: boolean,
    startTime?: string,
    endTime?: string
  ) => (e: React.MouseEvent) => void;
  onMouseEnter: (
    dayIndex: number,
    slotIndex: number,
    startTime?: string,
    endTime?: string
  ) => (e: React.MouseEvent) => void;
  onMouseOver: (
    dayIndex: number,
    slotIndex?: number
  ) => (e: React.MouseEvent) => void;
  onConfirmSelection: () => void;
  setSelection: React.Dispatch<React.SetStateAction<SelectionState>>;
}

// ADD AvailableSlotCard interface
export interface AvailableSlotCardProps {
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

export type AppointmentDetailsPopupProps = {
  appointment: Appointment;
  onClose: () => void;
  position: { top: number; left: number };
  timeZone?: string;
};

export const MONTHDAYWEEKTOGGLE: ViewMode[] = ['Day', 'Week', 'Month'];

export const MODECONSTANT: Record<string, ViewMode> = {
  DAY: 'Day',
  MONTH: 'Month',
  WEEK: 'Week',
};

import type { Moment } from "moment";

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
  startDateTime?: Date;
  endDateTime?: Date;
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
  startTime: string | Date | Moment;
  endTime: string | Date | Moment;
  color: string;
  [key: string]: any; // Allow additional properties
}

export interface AvailableSlot {
  id?: number | string;
  slottime: string;
  date: string;
  available: boolean;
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
  onAvailableSlotSet?: (slot: AvailableSlot) => void;
  initialView?: ViewMode;
  startFromMonday?: boolean;
  timeFormat?: TimeSlotFormat;
  workHours?: {
    start: number;
    end: number;
  };
  timeZone?: string;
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
  index?: number;
  onClick: (data: Appointment) => void;
  resultHeight?: number; // dynamic height in px
  isAbsolute?: boolean; // for absolute positioning like in calendar
  isDayView?: boolean; // for day view mode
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
  setSelection: React.Dispatch<React.SetStateAction<SelectionState>>;
  handleConfirmSelection: () => void;
}

export interface MonthViewComponentInterface {
  month: CalendarCell[][];
  appointments?: Appointment[];
  handleAppointmentClick: (data: Appointment) => void;
}

export const MONTHDAYWEEKTOGGLE: ViewMode[] = ['Day', 'Week', 'Month'];
export const MODECONSTANT: Record<string, ViewMode> = {
  DAY: 'Day',
  MONTH: 'Month',
  WEEK: 'Week',
};

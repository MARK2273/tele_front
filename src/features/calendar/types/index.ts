// User types
export interface TherapistUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
}

// Therapist types
export interface Therapist {
  id: string;
  user_id: string;
  tenant_id: string;
  bio: string | null;
  years_experience: number | null;
  hourly_rate: number | null;
  token: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  user: TherapistUser;
}

// Availability slot types
export interface AvailabilitySlot {
  id: string;
  tenant_id: string;
  therapist_id: string;
  start_time: string;
  end_time: string;
  status: string;
  therapist: Therapist;
}

// API Response types
export interface GetAvailabilityResponse {
  success: boolean;
  message: string;
  data: {
    data: AvailabilitySlot[];
    total: number;
    page: number;
    limit: number;
  };
}

// Hook parameter types
export interface GetAvilibleSlotParams {
  therapist_id: string;
  tenant_id: string;
  page?: number;
  limit?: number;
  date?: string;
}

export interface CreateAvilibleSlotData {
  therapist_id: string;
  start_time: string;
  end_time: string;
  status: string;
}

export interface CreateAvilibleSlotParams {
  data: CreateAvilibleSlotData;
  tenant_id: string;
}

export interface RemoveAvilibleSlotParams {
  id: string;
  tenant_id: string;
}

// Calendar Component Types
export interface User {
  tenant_id: string;
  therapist_id?: string;
}

export interface CalendarSlotData {
  therapist_id: string;
  start_time: string;
  end_time: string;
  status: string;
}

export interface Appointment {
  id: string;
  title: string;
  client: string;
  type: 'individual' | 'group';
  startTime: string;
  endTime: string;
  color: string;
  description: string;
  location: string;
}

export interface WorkHours {
  start: number;
  end: number;
}

export interface CustomCalendarProps {
  userId: string;
  appointments: Appointment[];
  availableSlots?: AvailabilitySlot[];
  onAppointmentClick: (appointment: Appointment) => void;
  onSlotSelect: (slots: CalendarSlotData[]) => void;
  onSlotsRemove: (slots: AvailabilitySlot[]) => void;
  initialView: string;
  startFromMonday: boolean;
  timeFormat: '12hr' | '24hr';
  workHours: WorkHours;
  timeInterval: number;
  timeSlotSize: number;
  displayHourOnly: boolean;
  timeZone: string;
}

// Handler function types
export type HandleCreateAvailabilitySlots = (slotsData: CalendarSlotData[]) => Promise<void>;
export type HandleRemoveAvailabilitySlots = (slots: AvailabilitySlot[]) => Promise<void>;
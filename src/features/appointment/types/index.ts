import type React from "react";

export interface Appointment {
  id: string;
  select: React.ReactNode;
  therapistname: string;
  therapyname: string;
  time: string;
  status: 'Upcoming' | 'Cancelled' | 'Completed';
  date: string;
  sessiontype: string;
  action: React.ReactNode;
}

export interface AppointmentTableColumn {
  id: keyof Appointment;
  header: string;
  accessorKey: keyof Appointment;
  cell?: (value: Appointment[keyof Appointment]) => React.ReactNode;
}

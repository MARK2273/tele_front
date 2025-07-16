import CustomCalendar from '@/stories/Common/Calender/CustomCalender';

const Calendar = () => {
  return (
    <CustomCalendar
      appointments={normalizedAppointments}
      availableSlots={dummyAvailableSlots}
      onAppointmentClick={(appt) => console.log('Appointment clicked:', appt)}
      onSlotSelect={(slot) => console.log('Slot selected:', slot)}
      initialView="Week"
      startFromMonday={true}
      timeFormat="24hr"
      workHours={{ start: 1, end: 24 }}
      timeInterval={30}
      timeSlotSize={30}
      displayHourOnly={true}
    />
  );
};

export default Calendar;


const normalizedAppointments: any[] = [
  {
    id: 'appt-1',
    title: 'Team Standup',
    client: 'Engineering Team',
    type: 'group',
    startTime: '2025-07-15T09:00:00Z',
    endTime: '2025-07-15T09:30:00Z',
    color: 'bg-blue-500',
    description: 'Daily standup meeting',
    location: 'Conference Room A',
  },
  {
    id: 'appt-1',
    title: 'Team Standup',
    client: 'Engineering Team',
    type: 'group',
    startTime: '2025-07-15T09:00:00Z',
    endTime: '2025-07-15T09:30:00Z',
    color: 'bg-blue-500',
    description: 'Daily standup meeting',
    location: 'Conference Room A',
  },
  {
    id: 'appt-2',
    title: 'Client Call',
    client: 'Acme Corp',
    type: 'individual',
    startTime: '2025-07-15T11:00:00Z',
    endTime: '2025-07-15T12:00:00Z',
    color: 'bg-green-500',
    description: 'Quarterly review',
    location: 'Zoom',
  },
  {
    id: 'appt-3',
    title: 'Lunch Break',
    client: 'Personal',
    type: 'individual',
    startTime: '2025-07-15T09:00:00Z',
    endTime: '2025-07-15T09:30:00Z',
    color: 'bg-yellow-500',
    description: '',
    location: 'Cafeteria',
  },
  {
    id: 'appt-4',
    title: 'Product Demo',
    client: 'Beta Testers',
    type: 'group',
    startTime: '2025-07-16T09:00:00Z',
    endTime: '2025-07-16T10:00:00Z',
    color: 'bg-purple-500',
    description: 'New feature showcase',
    location: 'Demo Room',
  },
  {
    id: 'appt-5',
    title: '1:1 Meeting',
    client: 'Sarah Johnson',
    type: 'individual',
    startTime: '2025-07-17T13:00:00Z',
    endTime: '2025-07-17T14:00:00Z',
    color: 'bg-red-500',
    description: 'Performance review',
    location: 'Office 302',
  },
  {
    id: 'appt-6',
    title: 'Workshop',
    client: 'Design Team',
    type: 'group',
    startTime: '2025-07-20T13:00:00Z',
    endTime: '2025-07-20T14:00:00Z',
    color: 'bg-orange-500',
    description: 'UI/UX best practices',
    location: 'Training Room',
  },
  {
    id: 'appt-7',
    title: 'Sales Review',
    client: 'Sales Team',
    type: 'group',
    startTime: '2025-07-15T09:00:00Z',
    endTime: '2025-07-15T10:00:00Z',
    color: 'bg-pink-500',
    description: 'Monthly target review',
    location: 'Meeting Room B',
  },
  {
    id: 'appt-3',
    title: 'Sales Review',
    client: 'Sales Team',
    type: 'group',
    startTime: '2025-07-15T09:00:00Z',
    endTime: '2025-07-15T10:00:00Z',
    color: 'bg-pink-500',
    description: 'Monthly target review',
    location: 'Meeting Room B',
  },
  {
    id: 'appt-8',
    title: 'Board Meeting',
    client: 'Board Members',
    type: 'group',
    startTime: '2025-07-19T15:00:00Z',
    endTime: '2025-07-19T16:00:00Z',
    color: 'bg-cyan-500',
    description: 'Strategic planning',
    location: 'HQ Main Hall',
  },
];



const dummyAvailableSlots: any[] = [
  {
    id: 'slot-1',
    slottime: '2025-07-15T10:00:00',
    date: '2025-07-15',
    available: true,
    slotType: 'standard',
    maxParticipants: 1,
  },
  {
    id: 'slot-2',
    slottime: '2025-07-15T10:30:00',
    date: '2025-07-15',
    available: true,
    slotType: 'standard',
    maxParticipants: 1,
  },
  {
    id: 'slot-3',
    slottime: '2025-07-16T09:00:00',
    date: '2025-07-16',
    available: true,
    slotType: 'priority',
    maxParticipants: 1,
  },
  {
    id: 'slot-4',
    slottime: '2025-07-16T07:00:00',
    date: '2025-07-16',
    available: true,
    slotType: 'group',
    maxParticipants: 5,
  },
  {
    id: 'slot-5',
    slottime: '2025-07-17T14:00:00',
    date: '2025-07-17',
    available: true,
    slotType: 'standard',
    maxParticipants: 1,
  },
  {
    id: 'slot-6',
    slottime: '2025-07-17T15:30:00',
    date: '2025-07-17',
    available: true,
    slotType: 'standard',
    maxParticipants: 1,
  },
  {
    id: 'slot-7',
    slottime: '2025-07-20T09:30:00',
    date: '2025-07-20',
    available: true,
    slotType: 'priority',
    maxParticipants: 1,
  },
  {
    id: 'slot-8',
    slottime: '2025-07-20T07:30:00',
    date: '2025-07-20',
    available: true,
    slotType: 'group',
    maxParticipants: 3,
  },
];

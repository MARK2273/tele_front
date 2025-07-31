import CustomCalendar from '@/stories/Common/Calender/CustomCalender.tsx';
import moment from 'moment';
import { useSelector } from 'react-redux';
import {
  useCreateAvilibilitySlots,
  useGetAvilibilitySlots,
  useRemoveAvilibilitySlots,
} from '@/api/calendar.ts';
import { currentUser } from '@/redux/ducks/user.ts';
import { showToast } from '@/helper';
import Spinner from '@/stories/Common/Loader/Spinner.tsx';
import type {
  User,
  CalendarSlotData,
  Appointment,
  AvailabilitySlot,
  HandleCreateAvailabilitySlots,
  HandleRemoveAvailabilitySlots,
} from '@/features/calendar/types';

export const CalendarMain = () => {
  const user: User = useSelector(currentUser);
  const {
    isPending: isLoading,
    data: aviliblityData,
    refetch,
  } = useGetAvilibilitySlots({
    page: 0,
    limit: 312,
    therapist_id: user?.therapist_id,
  });

  const {
    mutateAsync: createAvilibleSlots,
    isPending: isCreateingAvilibleSlots,
  } = useCreateAvilibilitySlots();

  const {
    mutateAsync: removeAvilibleSlot,
    isPending: isRemoveingAvilibleSlot,
  } = useRemoveAvilibilitySlots();

  const userTherapistId: string = user?.therapist_id;

  const handelCreateAviliblitySlots: HandleCreateAvailabilitySlots = async (
    slotsData: CalendarSlotData[]
  ) => {
    const currentAviliblitySlots: AvailabilitySlot[] =
      aviliblityData?.data?.data || [];

    const newData: CalendarSlotData[] = slotsData.filter(
      (slot: CalendarSlotData) =>
        !currentAviliblitySlots.some((existingSlot: AvailabilitySlot) =>
          moment(existingSlot.start_time).isSame(slot.start_time)
        )
    );

    if (newData?.length === 0) {
      showToast('All selected slots already exist');
      return;
    }

    try {
      const response = await createAvilibleSlots({
        data: newData,
      });

      const { success, data } = response;
      if (success && data) {
        showToast(
          `Availability slot${newData?.length > 1 ? 's' : ''} created successfully`
        );
        refetch();
      }
    } catch (error) {
      showToast(error as string, 'ERROR');
    }
  };

  const handelRemoveAvilibleSlots: HandleRemoveAvailabilitySlots = async (
    slots: AvailabilitySlot[]
  ) => {
    try {
    
      const response = await removeAvilibleSlot({
        id: slots.map((d)=>d.id),
      });

      const { success } = response;
      if (success) {
        showToast(`Availability slot Removed successfully`);
        refetch();
      }
    } catch (error) {
      console.log(error);
      showToast(error as string, 'ERROR');
    }
  };

  if (isLoading || isCreateingAvilibleSlots || isRemoveingAvilibleSlot) {
    return <Spinner />;
  }

  return (
    <CustomCalendar
      userId={userTherapistId}
      appointments={normalizedAppointments}
      availableSlots={aviliblityData?.data?.data}
      onAppointmentClick={(appt: Appointment) =>
        console.log('Appointment clicked:', appt)
      }
      onSlotSelect={handelCreateAviliblitySlots}
      onSlotsRemove={handelRemoveAvilibleSlots}
      initialView="Week"
      startFromMonday={true}
      timeFormat="24hr"
      workHours={{ start: 1, end: 24 }}
      timeInterval={60}
      timeSlotSize={40}
      displayHourOnly={false}
      timeZone="UTC"
    />
  );
};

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

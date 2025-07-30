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
import type {  User,
  CalendarSlotData,
  Appointment,
  AvailabilitySlot,
  HandleCreateAvailabilitySlots,
  HandleRemoveAvailabilitySlots } from '@/features/calendar/types';


export const CalendarMain = () => {
  const user: User = useSelector(currentUser);
  const {
    isPending: isLoading,
    data: aviliblityData,
    refetch,
  } = useGetAvilibilitySlots({
    tenant_id: user?.tenant_id,
    page: 0,
    limit: 312,
    therapist_id: user?.therapist_id || 'bde3acf9-212d-48cd-a251-4b18f6260c4c',
  });

  const {
    mutateAsync: createAvilibleSlots,
    isPending: isCreateingAvilibleSlots,
  } = useCreateAvilibilitySlots();

  const {
    mutateAsync: removeAvilibleSlot,
    isPending: isRemoveingAvilibleSlot,
  } = useRemoveAvilibilitySlots();

  const userTherapistId: string =
    user?.therapist_id || 'bde3acf9-212d-48cd-a251-4b18f6260c4c';

  const handelCreateAviliblitySlots: HandleCreateAvailabilitySlots = async (slotsData: CalendarSlotData[]) => {
    const currentAviliblitySlots: AvailabilitySlot[] = aviliblityData?.data?.data || [];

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
        tenant_id: user?.tenant_id,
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

  const handelRemoveAvilibleSlots: HandleRemoveAvailabilitySlots = async (slots: AvailabilitySlot[]) => {
    try {
      console.log(slots);
      const slot: AvailabilitySlot = slots[0];
      console.log(slots);
      const response = await removeAvilibleSlot({
        id: slot.id,
        tenant_id: user?.tenant_id,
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
      appointments={[]}
      availableSlots={aviliblityData?.data?.data}
      onAppointmentClick={(appt: Appointment) => console.log('Appointment clicked:', appt)}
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
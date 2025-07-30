import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';

import ClientAppointment from './ClientAppointment';
import TherapistAppointment from './TherapistAppointment';
import AdminAppointment from './AdminAppointment';

const Appointment = () => {
  const user = useSelector(currentUser);
  const userRole = user.role?.toLowerCase() || 'client';

  switch (userRole) {
    case 'therapist':
      return <TherapistAppointment />;
    case 'admin':
      return <AdminAppointment />;
    case 'client':
    default:
      return <ClientAppointment />;
  }
};

export default Appointment;

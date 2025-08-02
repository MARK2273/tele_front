import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';

import ClientAppointment from './ClientAppointment';
import TherapistAppointment from './TherapistAppointment';
import AdminAppointment from './AdminAppointment';
import { UserRole } from '@/api/types';

const Appointment = () => {
  const user = useSelector(currentUser);
  const userRole = user.role || UserRole.CLIENT;

  switch (userRole) {
    case UserRole.THERAPIST:
      return <TherapistAppointment />;
    case UserRole.ADMIN:
      return <AdminAppointment />;
    case UserRole.CLIENT:
    default:
      return <ClientAppointment />;
  }
};

export default Appointment;

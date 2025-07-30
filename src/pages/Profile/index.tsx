import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import ClientProfile from './ClientProfile';
import TherapistProfile from './TherapistProfile';
import AdminProfile from './AdminProfile';
import { RolesEnum } from '@/enums';

const Profile = () => {
  const user = useSelector(currentUser);
  const userRole = user.role?.toLowerCase() || 'client';

  // Render the appropriate profile based on user role
  switch (userRole) {
    case RolesEnum.THERAPIST:
      return <TherapistProfile />;
    case RolesEnum.ADMIN:
      return <AdminProfile />;
    case RolesEnum.CLIENT :
    default:
      return <ClientProfile />;
  }
};

export default Profile;

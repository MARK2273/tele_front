import React from 'react';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import ClientDashboard from './ClientDashboard';
import TherapistDashboard from './TherapistDashboard';
import AdminDashboard from './AdminDashboard';
import { UserRole } from '@/api/types';

const RoleBasedDashboard: React.FC = () => {
  const user = useSelector(currentUser);
  const userRole = user.role || UserRole.CLIENT;

  // Render the appropriate dashboard based on user role
  switch (userRole) {
    case UserRole.THERAPIST:
      return <TherapistDashboard />;
    case UserRole.ADMIN:
      return <AdminDashboard />;
    case UserRole.CLIENT:
    default:
      return <ClientDashboard />;
  }
};

export default RoleBasedDashboard; 
import React from 'react';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import ClientDashboard from './ClientDashboard';
import TherapistDashboard from './TherapistDashboard';
import AdminDashboard from './AdminDashboard';

const RoleBasedDashboard: React.FC = () => {
  const user = useSelector(currentUser);
  const userRole = user.role?.toLowerCase() || 'client';

  // Render the appropriate dashboard based on user role
  switch (userRole) {
    case 'therapist':
      return <TherapistDashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'client':
    default:
      return <ClientDashboard />;
  }
};

export default RoleBasedDashboard; 
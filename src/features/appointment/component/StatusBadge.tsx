import React from 'react';
import type { Appointment } from '@/features/appointment/types';

interface StatusBadgeProps {
  status: Appointment['status'];
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'Completed':
        return 'bg-Green';
      case 'Cancelled':
        return 'bg-red';
      case 'Upcoming':
        return 'bg-yellow';
      default:
        return 'bg-primarylight';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium leading-4 text-white ${getStatusColor(status)}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

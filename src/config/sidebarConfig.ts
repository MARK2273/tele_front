import { ROUTES } from '@/constants/routePath';
import type { IconNameType } from '@/stories/Common';
import { UserRole } from '@/api/types';

export interface SidebarMenuItem {
  icon: IconNameType;
  label: string;
  path: string;
  roles: string[];
}

export const sidebarMenuItems: SidebarMenuItem[] = [
  // Dashboard - Available for all roles
  {
    icon: 'dashboard',
    label: 'Dashboard',
    path: ROUTES.DASHBOARD.path,
    roles: [UserRole.CLIENT, UserRole.THERAPIST, UserRole.ADMIN],
  },

  // admin transaction - Only for admin
  {
    icon: 'transaction',
    label: 'Transaction',
    path: ROUTES.TRANSACTION.path,
    roles: [UserRole.ADMIN],
  },

  // User Management - Only for admin
  {
    icon: 'client',
    label: 'User Management',
    path: ROUTES.USER_MANAGEMENT.path,
    roles: [UserRole.ADMIN],
  },

  // Therapist Management - Only for admin
  {
    icon: 'therapist',
    label: 'Therapist Management',
    path: ROUTES.THERAPIST_MANAGEMENT.path,
    roles: [UserRole.ADMIN],
  },

  // Admin Staff  - Only for admin
  {
    icon: 'adminStaff',
    label: 'Admin Staff',
    path: ROUTES.ADMIN_STAFF.path,
    roles: [UserRole.ADMIN],
  },
  // Appointment - Available for all roles
  {
    icon: 'appointment',
    label: 'All Appointments',
    path: ROUTES.APPOINTMENT.path,
    roles: [UserRole.THERAPIST],
  },
  {
    icon: 'appointment',
    label: 'My Appointments',
    path: ROUTES.APPOINTMENT.path,
    roles: [UserRole.CLIENT],
  },


  // manage - Only for admin
  {
    icon: 'appointment',
    label: 'Management',
    path: ROUTES.MANAGEMENT.path,
    roles: [UserRole.ADMIN],
  },

  // Appointment - Available for admin
  {
    icon: 'list',
    label: 'Appointment List',
    path: ROUTES.APPOINTMENT.path,
    roles: [UserRole.ADMIN],
  },

  // My Client - Only for therapist
  {
    icon: 'client',
    label: 'My Clients',
    path: ROUTES.MY_CLIENT.path,
    roles: [UserRole.THERAPIST],
  },

  // Calendar - Available for all roles
  {
    icon: 'calendar',
    label: 'Calendar',
    path: ROUTES.CALENDAR.path,
    roles: [UserRole.THERAPIST],
  },

  // Transaction - Only for client and admin
  {
    icon: 'transaction',
    label: 'Transactions',
    path: ROUTES.TRANSACTION.path,
    roles: [UserRole.CLIENT],
  },

  // Chat - Available for all roles
  {
    icon: 'chat',
    label: 'Chat',
    path: ROUTES.CHAT.path,
    roles: [UserRole.CLIENT, UserRole.THERAPIST],
  },

  // Settings - Available for all roles
  {
    icon: 'settings',
    label: 'Settings',
    path: ROUTES.SETTINGS.path,
    roles: [UserRole.CLIENT, UserRole.THERAPIST, UserRole.ADMIN],
  },
];

export const getMenuItemsByRole = (userRole: string): SidebarMenuItem[] => {
  return sidebarMenuItems.filter((item) =>
    item.roles.includes(userRole)
  );
};

export const getDefaultRouteByRole = (userRole: string): string => {
  const roleMenus = getMenuItemsByRole(userRole);
  const dashboardItem = roleMenus.find((item) => item.label === 'Dashboard');
  return dashboardItem?.path || ROUTES.DASHBOARD.path;
};

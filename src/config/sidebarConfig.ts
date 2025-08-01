import { ROUTES } from '@/constants/routePath';
import type { IconNameType } from '@/stories/Common';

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
    roles: ['client', 'therapist', 'admin'],
  },

  // admin transaction - Only for admin
  {
    icon: 'transaction',
    label: 'Transaction',
    path: ROUTES.TRANSACTION.path,
    roles: ['admin'],
  },

  // User Management - Only for admin
  {
    icon: 'client',
    label: 'User Management',
    path: ROUTES.USER_MANAGEMENT.path,
    roles: ['admin'],
  },

  // Therapist Management - Only for admin
  {
    icon: 'therapist',
    label: 'Therapist Management',
    path: ROUTES.THERAPIST_MANAGEMENT.path,
    roles: ['admin'],
  },

  // Admin Staff  - Only for admin
  {
    icon: 'adminStaff',
    label: 'Admin Staff',
    path: ROUTES.ADMIN_STAFF.path,
    roles: ['admin'],
  },
  // Appointment - Available for all roles
  {
    icon: 'appointment',
    label: 'All Appointments',
    path: ROUTES.APPOINTMENT.path,
    roles: ['therapist'],
  },
  {
    icon: 'appointment',
    label: 'My Appointments',
    path: ROUTES.APPOINTMENT.path,
    roles: ['client'],
  },


  // manage - Only for admin
  {
    icon: 'appointment',
    label: 'Management',
    path: ROUTES.MANAGEMENT.path,
    roles: ['admin'],
  },

  // Appointment - Available for admin
  {
    icon: 'list',
    label: 'Appointment List',
    path: ROUTES.APPOINTMENT.path,
    roles: ['admin'],
  },

  // My Client - Only for therapist
  {
    icon: 'client',
    label: 'My Clients',
    path: ROUTES.MY_CLIENT.path,
    roles: ['therapist'],
  },

  // Calendar - Available for all roles
  {
    icon: 'calendar',
    label: 'Calendar',
    path: ROUTES.CALENDAR.path,
    roles: ['therapist'],
  },

  // Transaction - Only for client and admin
  {
    icon: 'transaction',
    label: 'Transactions',
    path: ROUTES.TRANSACTION.path,
    roles: ['client'],
  },

  // Chat - Available for all roles
  {
    icon: 'chat',
    label: 'Chat',
    path: ROUTES.CHAT.path,
    roles: ['client', 'therapist'],
  },

  // Settings - Available for all roles
  {
    icon: 'settings',
    label: 'Settings',
    path: ROUTES.SETTINGS.path,
    roles: ['client', 'therapist', 'admin'],
  },
];

export const getMenuItemsByRole = (userRole: string): SidebarMenuItem[] => {
  return sidebarMenuItems.filter((item) =>
    item.roles.includes(userRole.toLowerCase())
  );
};

export const getDefaultRouteByRole = (userRole: string): string => {
  const roleMenus = getMenuItemsByRole(userRole);
  const dashboardItem = roleMenus.find((item) => item.label === 'Dashboard');
  return dashboardItem?.path || ROUTES.DASHBOARD.path;
};

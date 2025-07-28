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
  
  // Appointment - Available for all roles
  {
    icon: 'appointment',
    label: 'Appointment',
    path: ROUTES.APPOINTMENT.path,
    roles: ['client', 'therapist', 'admin'],
  },
  
  // Calendar - Available for all roles
  {
    icon: 'calendar',
    label: 'Calendar',
    path: ROUTES.CALENDAR.path,
    roles: ['client', 'therapist', 'admin'],
  },
  
  // Client - Only for admin
  {
    icon: 'client',
    label: 'Client',
    path: ROUTES.CLIENT.path,
    roles: ['admin'],
  },
  
  // My Client - Only for therapist
  {
    icon: 'client',
    label: 'My Client',
    path: ROUTES.MY_CLIENT.path,
    roles: ['therapist'],
  },
  
  // Transaction - Only for client and admin
  {
    icon: 'transaction',
    label: 'Transaction',
    path: ROUTES.TRANSACTION.path,
    roles: ['client', 'admin'],
  },
  
  // User Management - Only for admin
  {
    icon: 'user',
    label: 'User Management',
    path: ROUTES.USER_MANAGEMENT.path,
    roles: ['admin'],
  },
  
  // Therapist Management - Only for admin
  {
    icon: 'user',
    label: 'Therapist Management',
    path: ROUTES.THERAPIST_MANAGEMENT.path,
    roles: ['admin'],
  },
  
  // Management - Only for admin
  {
    icon: 'settings',
    label: 'Management',
    path: ROUTES.MANAGEMENT.path,
    roles: ['admin'],
  },
  
  // Chat - Available for all roles
  {
    icon: 'chat',
    label: 'Chat',
    path: ROUTES.CHAT.path,
    roles: ['client', 'therapist', 'admin'],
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
  return sidebarMenuItems.filter(item => 
    item.roles.includes(userRole.toLowerCase())
  );
};

export const getDefaultRouteByRole = (userRole: string): string => {
  const roleMenus = getMenuItemsByRole(userRole);
  const dashboardItem = roleMenus.find(item => item.label === 'Dashboard');
  return dashboardItem?.path || ROUTES.DASHBOARD.path;
}; 
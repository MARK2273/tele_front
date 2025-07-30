import Calendar from '@/pages/Calender';
import React from 'react';
import type { RouteObject } from 'react-router-dom';

const Landing = React.lazy(() => import('@/pages/Landing'));
const Dashboard = React.lazy(() => import('@/pages/Dashboard'));
const Profile = React.lazy(() => import('@/pages/Profile'));
const Client = React.lazy(() => import('@/pages/Client'));
const Appointment = React.lazy(() => import('@/pages/Appointment'));
const BookAppointment = React.lazy(
  () => import('@/pages/Appointment/BookAppointment')
);
const BookSlot = React.lazy(() => import('@/pages/Appointment/BookSlot'));
const BookAppointmentDetails = React.lazy(
  () => import('@/pages/Appointment/BookAppointmentDetails')
);
const AppointmentPayment = React.lazy(
  () => import('@/pages/Appointment/Payment/AppointmentPayment')
);
const Login = React.lazy(() => import('@/pages/Login'));
const Register = React.lazy(() => import('@/pages/Login'));
const Forgot = React.lazy(() => import('@/pages/Login'));
const ResetPassword = React.lazy(() => import('@/pages/Login'));
const PasswordChanged = React.lazy(() => import('@/pages/Login'));
const Verification = React.lazy(() => import('@/pages/Login'));
const TherapistLogin = React.lazy(() => import('@/pages/Therapist/Login'));
const TherapistRegister = React.lazy(() => import('@/pages/Therapist/Login'));
const TherapistForgot = React.lazy(() => import('@/pages/Therapist/Login'));
const TherapistResetPassword = React.lazy(
  () => import('@/pages/Therapist/Login')
);
const TherapistPasswordChanged = React.lazy(
  () => import('@/pages/Therapist/Login')
);
const TherapistVerification = React.lazy(
  () => import('@/pages/Therapist/Login')
);
const AdminLogin = React.lazy(() => import('@/pages/Admin/Login'))
const AdminForgot = React.lazy(() => import('@/pages/Admin/Login'))
const AdminResetPassword = React.lazy(() => import('@/pages/Admin/Login'))
const AdminVerification = React.lazy(() => import('@/pages/Admin/Login'))
const AdminPasswordChanged = React.lazy(() => import('@/pages/Admin/Login'))

export type RoutesType = {
  [key in
  | 'DEFAULT'
  | 'DASHBOARD'
  | 'PROFILE'
  | 'APPOINTMENT'
  | 'BOOK_APPOINTMENT'
  | 'BOOK_SLOT'
  | 'BOOK_APPOINTMENTS_DETAILS'
  | 'APPOINTMENT_PAYMENT'
  | 'CLIENT'
  | 'MY_CLIENT'
  | 'CALENDAR'
  | 'CHAT'
  | 'SETTINGS'
  | 'TRANSACTION'
  | 'USER_MANAGEMENT'
  | 'THERAPIST_MANAGEMENT'
  | 'LOGIN'
  | 'REGISTER'
  | 'FORGOT'
  | 'RESETPASSWORD'
  | 'PASSWORD_CHANGED'
  | 'VERIFICATION'
  | 'THERAPIST_LOGIN'
  | 'THERAPIST_REGISTER'
  | 'THERAPIST_FORGOT'
  | 'THERAPIST_RESET_PASSWORD'
  | 'THERAPIST_PASSWORD_CHANGED'
  | 'THERAPIST_VERIFICATION'
  | 'ADMIN_LOGIN'
  | 'ADMIN_FORGOT'
  | 'ADMIN_RESET_PASSWORD'
  | 'ADMIN_PASSWORD_CHANGED'
  | 'ADMIN_VERIFICATION'
  | 'ADMIN_STAFF'
  | 'MANAGEMENT'
  | 'NOT_FOUND']: {
    path: string;
    headerName?: string;
    routeType: 'public' | 'un-authenticate' | 'authenticate';
    isHeaderVisible?: boolean;
    isFooterVisible?: boolean;
    element: RouteObject['element'];
    errorElement?: RouteObject['errorElement'];
  };
};

export const ROUTES: RoutesType = {
  DEFAULT: {
    path: '/',
    routeType: 'public',
    element: <Landing />,
  },
  LOGIN: {
    path: '/login',
    routeType: 'un-authenticate',
    element: <Login />,
  },
  REGISTER: {
    path: '/register',
    routeType: 'un-authenticate',
    element: <Register />,
  },
  FORGOT: {
    path: '/forgot',
    routeType: 'un-authenticate',
    element: <Forgot />,
  },
  RESETPASSWORD: {
    path: '/reset-password',
    routeType: 'un-authenticate',
    element: <ResetPassword />,
  },
  PASSWORD_CHANGED: {
    path: '/password-changed',
    routeType: 'un-authenticate',
    element: <PasswordChanged />,
  },
  VERIFICATION: {
    path: '/verification',
    routeType: 'un-authenticate',
    element: <Verification />,
  },
  THERAPIST_LOGIN: {
    path: '/therapist/login',
    routeType: 'un-authenticate',
    element: <TherapistLogin />,
  },
  THERAPIST_REGISTER: {
    path: '/therapist/register',
    routeType: 'un-authenticate',
    element: <TherapistRegister />,
  },
  THERAPIST_FORGOT: {
    path: '/therapist/forgot',
    routeType: 'un-authenticate',
    element: <TherapistForgot />,
  },
  THERAPIST_RESET_PASSWORD: {
    path: '/therapist/reset-password',
    routeType: 'un-authenticate',
    element: <TherapistResetPassword />,
  },
  THERAPIST_PASSWORD_CHANGED: {
    path: '/therapist/password-changed',
    routeType: 'un-authenticate',
    element: <TherapistPasswordChanged />,
  },
  THERAPIST_VERIFICATION: {
    path: '/therapist/verification',
    routeType: 'un-authenticate',
    element: <TherapistVerification />,
  },
  PROFILE: {
    path: '/profile',
    routeType: 'authenticate',
    element: <Profile />,
  },
  DASHBOARD: {
    path: '/dashboard',
    routeType: 'authenticate',
    headerName: 'Dashboard',
    element: <Dashboard />,
  },
  APPOINTMENT: {
    path: '/appointment',
    routeType: 'authenticate',
    headerName: 'Appointment',
    element: <Appointment />,
  },
  BOOK_APPOINTMENT: {
    path: '/book-appointment',
    routeType: 'authenticate',
    headerName: 'Book Appointment',
    element: <BookAppointment />,
  },
  BOOK_SLOT: {
    path: '/book-slot',
    routeType: 'authenticate',
    headerName: 'Book Appointment',
    element: <BookSlot />,
  },
  BOOK_APPOINTMENTS_DETAILS: {
    path: '/book-appointments-details',
    routeType: 'authenticate',
    headerName: 'Book Appointment',
    element: <BookAppointmentDetails />,
  },
  APPOINTMENT_PAYMENT: {
    path: '/appointment-payment',
    routeType: 'authenticate',
    headerName: 'Book Appointment',
    element: <AppointmentPayment />,
  },
  CLIENT: {
    path: '/client',
    routeType: 'authenticate',
    headerName: 'Client',
    element: <Client />,
  },
  MY_CLIENT: {
    path: '/my-client',
    routeType: 'authenticate',
    headerName: 'My Client',
    element: <Client />,
  },
  CALENDAR: {
    path: '/calendar',
    routeType: 'authenticate',
    headerName: 'Calendar',
    element: <Calendar />,
  },
  CHAT: {
    path: '/chat',
    routeType: 'authenticate',
    headerName: 'Chat',
    element: <>Chat</>,
  },
  SETTINGS: {
    path: '/settings',
    routeType: 'authenticate',
    headerName: 'Settings',
    element: <>Settings</>,
  },
  TRANSACTION: {
    path: '/transaction',
    routeType: 'authenticate',
    headerName: 'Transaction',
    element: <>Transaction</>,
  },
  USER_MANAGEMENT: {
    path: '/user-management',
    routeType: 'authenticate',
    headerName: 'User Management',
    element: <>User Management</>,
  },
  THERAPIST_MANAGEMENT: {
    path: '/therapist-management',
    routeType: 'authenticate',
    headerName: 'Therapist Management',
    element: <>Therapist Management</>,
  },
  ADMIN_LOGIN: {
    path: '/admin/login',
    routeType: 'public',
    element: <AdminLogin />,
  },
  ADMIN_FORGOT: {
    path: '/admin/forgot',
    routeType: 'public',
    element: <AdminForgot />,
  },
  ADMIN_RESET_PASSWORD: {
    path: '/admin/reset-password',
    routeType: 'public',
    element: <AdminResetPassword />,
  },
  ADMIN_PASSWORD_CHANGED: {
    path: '/admin/password-changed',
    routeType: 'public',
    element: <AdminVerification />,
  },
  ADMIN_VERIFICATION: {
    path: '/admin/verification',
    routeType: 'public',
    element: <AdminPasswordChanged />,
  },
  MANAGEMENT :{
    path: '/management',
    routeType: 'authenticate',
    headerName: 'Management',
    element: <>Management</>,
  },
  ADMIN_STAFF: {
    path: '/staff',
    routeType: 'authenticate',
    headerName: 'Admin Staff',
    element: <>Admin Staff</>,
  },
  NOT_FOUND: {
    path: '*',
    routeType: 'public',
    element: <>NOT FOUND</>,
  },
};

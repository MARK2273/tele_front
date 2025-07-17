import Calendar from '@/pages/Calender';
import React from 'react';
import type { RouteObject } from 'react-router-dom';

const Landing = React.lazy(() => import('@/pages/Landing'));
const Dashboard = React.lazy(() => import('@/pages/Dashboard'));
const Profile = React.lazy(() => import('@/pages/Profile'));
const Client = React.lazy(() => import('@/pages/Client'));
const Appointment = React.lazy(() => import('@/pages/Appointment'));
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
export type RoutesType = {
  [key in
    | 'DEFAULT'
    | 'DASHBOARD'
    | 'PROFILE'
    | 'APPOINTMENT'
    | 'CLIENT'
    | 'CALENDAR'
    | 'CHAT'
    | 'SETTINGS'
    | 'LOGIN'
    | 'REGISTER'
    | 'FORGOT'
    | 'RESETPASSWORD'
    | 'PASSWORDCHANGED'
    | 'VERIFICATION'
    | 'THERAPISTLOGIN'
    | 'THERAPISTREGISTER'
    | 'THERAPISTFORGOT'
    | 'THERAPISTRESETPASSWORD'
    | 'THERAPISTPASSWORDCHANGED'
    | 'THERAPISTVERIFICATION'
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
// & {
//   [key in
//     | 'USER_MANAGEMENT_EDIT_DOCTOR'
//   ]: {
//     navigatePath: (id: number | string) => string;
//   };
// };

export const ROUTES: RoutesType = {
  DEFAULT: {
    path: '/',
    routeType: 'public',
    element: <Landing />,
  },
  LOGIN: {
    path: '/login',
    routeType: 'public',
    element: <Login />,
  },
  REGISTER: {
    path: '/Register',
    routeType: 'public',
    element: <Register />,
  },
  FORGOT: {
    path: '/Forgot',
    routeType: 'public',
    element: <Forgot />,
  },
  RESETPASSWORD: {
    path: '/Reset-Password',
    routeType: 'public',
    element: <ResetPassword />,
  },
  PASSWORDCHANGED: {
    path: '/Password-Changed',
    routeType: 'public',
    element: <PasswordChanged />,
  },
  VERIFICATION: {
    path: '/Verification',
    routeType: 'public',
    element: <Verification />,
  },
  THERAPISTLOGIN: {
    path: '/Therapist/Login',
    routeType: 'public',
    element: <TherapistLogin />,
  },
  THERAPISTREGISTER: {
    path: '/Therapist/Register',
    routeType: 'public',
    element: <TherapistRegister />,
  },
  THERAPISTFORGOT: {
    path: '/Therapist/Forgot',
    routeType: 'public',
    element: <TherapistForgot />,
  },
  THERAPISTRESETPASSWORD: {
    path: '/Therapist/Reset-Password',
    routeType: 'public',
    element: <TherapistResetPassword />,
  },
  THERAPISTPASSWORDCHANGED: {
    path: '/Therapist/Password-Changed',
    routeType: 'public',
    element: <TherapistPasswordChanged />,
  },
  THERAPISTVERIFICATION: {
    path: '/Therapist/Verification',
    routeType: 'public',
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
  CLIENT: {
    path: '/client',
    routeType: 'authenticate',
    headerName: 'Client',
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
  NOT_FOUND: {
    path: '*',
    routeType: 'public',
    element: <>NOT FOUND</>,
  },
};

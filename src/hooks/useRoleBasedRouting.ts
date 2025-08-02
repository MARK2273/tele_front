import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { currentUser } from '@/redux/ducks/user';
import { getDefaultRouteByRole } from '@/config/sidebarConfig';
import { ROUTES } from '@/constants/routePath';
import { UserRole } from '@/api/types';

export const useRoleBasedRouting = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(currentUser);
  
  const userRole = user.role || UserRole.CLIENT;
  const isAuthenticated = !!user.accessToken && !!user.id;

  // Redirect to role-appropriate default route if user is on a generic route
  useEffect(() => {
    if (isAuthenticated) {
      const currentPath = location.pathname;
      const defaultRoute = getDefaultRouteByRole(userRole);
      
      // If user is on root path or login path, redirect to their default route
      if (currentPath === '/' || currentPath === ROUTES.LOGIN.path) {
        navigate(defaultRoute, { replace: true });
      }
    }
  }, [isAuthenticated, userRole, location.pathname, navigate]);

  // Check if current route is accessible for user's role
  const isRouteAccessible = (path: string): boolean => {
    // Define role-based route access
    const roleRoutes = {
      [UserRole.CLIENT]: [
        ROUTES.DASHBOARD.path,
        ROUTES.APPOINTMENT.path,
        ROUTES.CALENDAR.path,
        ROUTES.TRANSACTION.path,
        ROUTES.CHAT.path,
        ROUTES.SETTINGS.path,
        ROUTES.PROFILE.path,
        ROUTES.BOOK_APPOINTMENT.path,
        ROUTES.BOOK_SLOT.path,
        ROUTES.BOOK_APPOINTMENTS_DETAILS.path,
        ROUTES.APPOINTMENT_PAYMENT.path,
      ],
      [UserRole.THERAPIST]: [
        ROUTES.DASHBOARD.path,
        ROUTES.APPOINTMENT.path,
        ROUTES.MY_CLIENT.path,
        ROUTES.CALENDAR.path,
        ROUTES.CHAT.path,
        ROUTES.SETTINGS.path,
        ROUTES.PROFILE.path,
      ],
      [UserRole.ADMIN]: [
        ROUTES.DASHBOARD.path,
        ROUTES.APPOINTMENT.path,
        ROUTES.CLIENT.path,
        ROUTES.TRANSACTION.path,
        ROUTES.USER_MANAGEMENT.path,
        ROUTES.THERAPIST_MANAGEMENT.path,
        ROUTES.SETTINGS.path,
        ROUTES.MANAGEMENT.path,
        ROUTES.PROFILE.path,
        ROUTES.ADMIN_LOGIN.path,
        ROUTES.ADMIN_STAFF.path,
      ],
    };

    const allowedRoutes = roleRoutes[userRole as keyof typeof roleRoutes] || roleRoutes[UserRole.CLIENT];
    return allowedRoutes.includes(path);
  };

  return {
    userRole,
    isAuthenticated,
    isRouteAccessible,
    getDefaultRoute: () => getDefaultRouteByRole(userRole),
  };
}; 
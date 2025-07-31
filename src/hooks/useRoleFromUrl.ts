import { useLocation } from 'react-router-dom';

export const useRoleFromUrl = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  if (pathSegments.length > 0) {
    const firstSegment = pathSegments[0].toLowerCase();
    if (['admin', 'therapist'].includes(firstSegment)) {
      return firstSegment;
    }
  }

  return 'client'; // Default role
};

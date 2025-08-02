import { useLocation } from "react-router-dom";
import { UserRole } from "@/api/types";

export const useRoleFromUrl = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  if (pathSegments.length > 0) {
    const firstSegment = pathSegments[0].toLowerCase();
    if (["admin", "therapist", "client"].includes(firstSegment)) {
      return firstSegment as UserRole;
    }
  }
  return UserRole.CLIENT;
};

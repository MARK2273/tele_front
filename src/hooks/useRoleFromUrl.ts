import { useLocation } from "react-router-dom";
import { UserRole, UserRoleToSlug } from "@/api/types";

export const useRoleFromUrl = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  if (pathSegments.length > 0) {
    const firstSegment = pathSegments[0].toLowerCase();
    if (["admin", "therapist", "client"].includes(firstSegment)) {
      return UserRoleToSlug[firstSegment as UserRole];
    }
  }
  return UserRoleToSlug[UserRole.CLIENT];
};

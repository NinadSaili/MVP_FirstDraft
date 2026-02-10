import React from "react";
import { Navigate } from "react-router-dom";
import type { UserRole } from "../types";
import { useAuth } from "../hooks/useAuth";
import { ROUTES } from "../utils/routes";

export const RoleRoute: React.FC<React.PropsWithChildren<{ allowedRoles: UserRole[] }>> = ({
  allowedRoles,
  children
}) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to={ROUTES.login} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === "Doctor" ? ROUTES.doctorDashboard : ROUTES.patientDashboard} replace />;
  }

  return <>{children}</>;
};

import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ROUTES } from "../utils/routes";

const baseClass = "rounded-md px-3 py-2 text-sm font-medium";

export const Navigation: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <nav className="flex flex-wrap gap-2">
      {user.role === "Patient" ? (
        <>
          <NavLink
            to={ROUTES.patientDashboard}
            className={({ isActive }) =>
              `${baseClass} ${isActive ? "bg-primary-600 text-white" : "text-slate-600 hover:bg-slate-100"}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to={ROUTES.habits}
            className={({ isActive }) =>
              `${baseClass} ${isActive ? "bg-primary-600 text-white" : "text-slate-600 hover:bg-slate-100"}`
            }
          >
            Habits
          </NavLink>
        </>
      ) : (
        <>
          <NavLink
            to={ROUTES.doctorDashboard}
            className={({ isActive }) =>
              `${baseClass} ${isActive ? "bg-primary-600 text-white" : "text-slate-600 hover:bg-slate-100"}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to={ROUTES.habitOverview}
            className={({ isActive }) =>
              `${baseClass} ${isActive ? "bg-primary-600 text-white" : "text-slate-600 hover:bg-slate-100"}`
            }
          >
            Habits Overview
          </NavLink>
        </>
      )}
      <NavLink
        to={ROUTES.consultations}
        className={({ isActive }) =>
          `${baseClass} ${isActive ? "bg-primary-600 text-white" : "text-slate-600 hover:bg-slate-100"}`
        }
      >
        Consultations
      </NavLink>
    </nav>
  );
};

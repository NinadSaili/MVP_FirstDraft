import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { RoleRoute } from "./components/RoleRoute";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { PatientDashboard } from "./pages/PatientDashboard";
import { DoctorDashboard } from "./pages/DoctorDashboard";
import { ConsultationsList } from "./pages/ConsultationsList";
import { ConsultationDetail } from "./pages/ConsultationDetail";
import { Habits } from "./pages/Habits";
import { HabitsOverview } from "./pages/HabitsOverview";
import { NotFound } from "./pages/NotFound";
import { ROUTES } from "./utils/routes";

export const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path={ROUTES.login} element={<Login />} />
      <Route path={ROUTES.signup} element={<Signup />} />
      <Route
        path={ROUTES.patientDashboard}
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["Patient"]}>
              <AppLayout>
                <PatientDashboard />
              </AppLayout>
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.doctorDashboard}
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["Doctor"]}>
              <AppLayout>
                <DoctorDashboard />
              </AppLayout>
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.consultations}
        element={
          <ProtectedRoute>
            <AppLayout>
              <ConsultationsList />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={`${ROUTES.consultations}/:id`}
        element={
          <ProtectedRoute>
            <AppLayout>
              <ConsultationDetail />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.habits}
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["Patient"]}>
              <AppLayout>
                <Habits />
              </AppLayout>
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.habitOverview}
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["Doctor"]}>
              <AppLayout>
                <HabitsOverview />
              </AppLayout>
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to={ROUTES.login} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

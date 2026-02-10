import React from "react";
import { habitPlan, consultations } from "../services/mockData";

export const PatientDashboard: React.FC = () => {
  const upcomingConsultation = consultations.find((consultation) => consultation.status === "Scheduled");

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-lg font-semibold text-slate-900">Upcoming Consultation</h2>
        <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          {upcomingConsultation ? (
            <div className="space-y-1 text-sm text-slate-700">
              <p>Clinician: {upcomingConsultation.clinicianName}</p>
              <p>Scheduled: {upcomingConsultation.scheduledAt}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-600">No upcoming consultations scheduled.</p>
          )}
        </div>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-slate-900">Assigned Habit Plan</h2>
        <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-sm font-medium text-slate-900">{habitPlan.title}</p>
          <p className="mt-1 text-sm text-slate-600">{habitPlan.description}</p>
          <p className="mt-3 text-sm text-slate-600">Current streak: {habitPlan.streak} days</p>
        </div>
      </section>
    </div>
  );
};

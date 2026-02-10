import React from "react";
import { consultations, patientSummaries } from "../services/mockData";
import { StatusBadge } from "../components/StatusBadge";

export const DoctorDashboard: React.FC = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-lg font-semibold text-slate-900">Assigned Patients</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {patientSummaries.map((patient) => (
          <div key={patient.id} className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm font-medium text-slate-900">{patient.name}</p>
            <p className="mt-1 text-sm text-slate-600">Adherence: {patient.adherenceRate}%</p>
            <p className="text-xs text-slate-500">Last check-in: {patient.lastCheckIn}</p>
          </div>
        ))}
      </div>
    </section>
    <section>
      <h2 className="text-lg font-semibold text-slate-900">Recent Consultations</h2>
      <div className="mt-3 space-y-3">
        {consultations.map((consultation) => (
          <div key={consultation.id} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-sm font-medium text-slate-900">{consultation.patientName}</p>
              <p className="text-xs text-slate-500">{consultation.scheduledAt}</p>
            </div>
            <StatusBadge status={consultation.status} />
          </div>
        ))}
      </div>
    </section>
  </div>
);

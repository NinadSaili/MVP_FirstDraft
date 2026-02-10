import React from "react";
import { habitPlan, patientSummaries } from "../services/mockData";

export const HabitsOverview: React.FC = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-xl font-semibold text-slate-900">Patient Habit Adherence</h1>
      <p className="text-sm text-slate-600">Read-only view of patient adherence for assigned plans.</p>
    </div>
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-sm font-medium text-slate-900">Plan: {habitPlan.title}</p>
      <p className="mt-1 text-sm text-slate-600">{habitPlan.description}</p>
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      {patientSummaries.map((patient) => (
        <div key={patient.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-sm font-medium text-slate-900">{patient.name}</p>
          <p className="mt-1 text-sm text-slate-600">Adherence rate: {patient.adherenceRate}%</p>
          <p className="text-xs text-slate-500">Last check-in: {patient.lastCheckIn}</p>
        </div>
      ))}
    </div>
  </div>
);

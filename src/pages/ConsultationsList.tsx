import React from "react";
import { Link } from "react-router-dom";
import { consultations } from "../services/mockData";
import { StatusBadge } from "../components/StatusBadge";
import { ROUTES } from "../utils/routes";

export const ConsultationsList: React.FC = () => (
  <div className="space-y-4">
    <div>
      <h1 className="text-xl font-semibold text-slate-900">Consultations</h1>
      <p className="text-sm text-slate-600">Review upcoming and completed sessions.</p>
    </div>
    <div className="space-y-3">
      {consultations.map((consultation) => (
        <Link
          key={consultation.id}
          to={ROUTES.consultationDetail(consultation.id)}
          className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p className="text-sm font-medium text-slate-900">{consultation.patientName}</p>
            <p className="text-xs text-slate-500">{consultation.scheduledAt}</p>
          </div>
          <StatusBadge status={consultation.status} />
        </Link>
      ))}
    </div>
  </div>
);

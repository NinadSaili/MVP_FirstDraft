import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { consultations } from "../services/mockData";
import { StatusBadge } from "../components/StatusBadge";

export const ConsultationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const consultation = useMemo(
    () => consultations.find((item) => item.id === id),
    [id]
  );
  const [note, setNote] = useState(consultation?.summary ?? "");

  if (!consultation) {
    return <p className="text-sm text-slate-600">Consultation not found.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Consultation Detail</h1>
        <p className="text-sm text-slate-600">Review session information and capture notes.</p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-slate-900">{consultation.patientName}</p>
            <p className="text-xs text-slate-500">{consultation.scheduledAt}</p>
            <p className="text-xs text-slate-500">Clinician: {consultation.clinicianName}</p>
          </div>
          <StatusBadge status={consultation.status} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700" htmlFor="notes">
          Session Notes
        </label>
        <textarea
          id="notes"
          className="mt-2 min-h-[120px] w-full rounded-md border border-slate-200 px-3 py-2"
          placeholder="Capture non-diagnostic notes from the session."
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
        <p className="mt-2 text-xs text-slate-500">Notes are stored locally until a backend is connected.</p>
      </div>
    </div>
  );
};

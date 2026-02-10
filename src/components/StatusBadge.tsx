import React from "react";
import type { ConsultationStatus } from "../types";

const statusStyles: Record<ConsultationStatus, string> = {
  Scheduled: "bg-amber-100 text-amber-700",
  Completed: "bg-emerald-100 text-emerald-700"
};

export const StatusBadge: React.FC<{ status: ConsultationStatus }> = ({ status }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>{status}</span>
);

import React from "react";

export const LoadingSpinner: React.FC<{ label?: string }> = ({ label = "Loading" }) => (
  <div className="flex items-center gap-2 text-sm text-slate-600">
    <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-primary-600" />
    {label}
  </div>
);

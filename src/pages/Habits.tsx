import React, { useMemo, useState } from "react";
import { habitPlan } from "../services/mockData";

export const Habits: React.FC = () => {
  const initial = useMemo(
    () => habitPlan.progress.map((item) => ({ ...item })),
    []
  );
  const [progress, setProgress] = useState(initial);

  const completedCount = progress.filter((item) => item.completed).length;
  const streak = completedCount >= 3 ? habitPlan.streak + 1 : habitPlan.streak;

  const toggleDay = (index: number) => {
    setProgress((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? {
              ...item,
              completed: !item.completed
            }
          : item
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Daily Habit Checklist</h1>
        <p className="text-sm text-slate-600">Track your daily completion for the assigned plan.</p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-sm font-medium text-slate-900">{habitPlan.title}</p>
        <p className="mt-1 text-sm text-slate-600">{habitPlan.description}</p>
        <div className="mt-4 space-y-2">
          {progress.map((item, index) => (
            <label key={item.date} className="flex items-center gap-3 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleDay(index)}
                className="h-4 w-4 rounded border-slate-300 text-primary-600"
              />
              {item.date}
            </label>
          ))}
        </div>
        <div className="mt-4 text-sm text-slate-600">
          <p>Current streak: {streak} days</p>
          <p>Weekly progress: {completedCount}/5 days completed</p>
        </div>
      </div>
    </div>
  );
};

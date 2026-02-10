import type { Consultation, HabitPlan, PatientSummary } from "../types";

export const consultations: Consultation[] = [
  {
    id: "c-100",
    patientName: "Alex Patient",
    clinicianName: "Dr. Rivera",
    scheduledAt: "2024-05-10 10:00 AM",
    status: "Scheduled"
  },
  {
    id: "c-101",
    patientName: "Jordan Wells",
    clinicianName: "Dr. Rivera",
    scheduledAt: "2024-05-05 02:30 PM",
    status: "Completed",
    summary: "Follow-up completed."
  }
];

export const habitPlan: HabitPlan = {
  id: "h-1",
  title: "Daily Movement",
  description: "Complete a 20-minute walk each day.",
  streak: 4,
  progress: [
    { date: "Mon", completed: true },
    { date: "Tue", completed: true },
    { date: "Wed", completed: false },
    { date: "Thu", completed: true },
    { date: "Fri", completed: false }
  ]
};

export const patientSummaries: PatientSummary[] = [
  {
    id: "p-1",
    name: "Alex Patient",
    adherenceRate: 82,
    lastCheckIn: "2024-05-06"
  },
  {
    id: "p-2",
    name: "Jordan Wells",
    adherenceRate: 74,
    lastCheckIn: "2024-05-04"
  }
];

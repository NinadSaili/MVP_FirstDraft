export type UserRole = "Patient" | "Doctor";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type ConsultationStatus = "Scheduled" | "Completed";

export type Consultation = {
  id: string;
  patientName: string;
  clinicianName: string;
  scheduledAt: string;
  status: ConsultationStatus;
  summary?: string;
};

export type HabitProgress = {
  date: string;
  completed: boolean;
};

export type HabitPlan = {
  id: string;
  title: string;
  description: string;
  streak: number;
  progress: HabitProgress[];
};

export type PatientSummary = {
  id: string;
  name: string;
  adherenceRate: number;
  lastCheckIn: string;
};

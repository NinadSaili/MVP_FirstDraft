export const ROUTES = {
  login: "/login",
  signup: "/signup",
  patientDashboard: "/patient",
  doctorDashboard: "/doctor",
  consultations: "/consultations",
  consultationDetail: (id: string) => `/consultations/${id}`,
  habits: "/habits",
  habitOverview: "/habits/overview"
};

import React from "react";
import { screen } from "@testing-library/react";
import { DoctorDashboard } from "../pages/DoctorDashboard";
import { renderWithProviders, createAuthValue } from "./testUtils";

describe("DoctorDashboard", () => {
  it("renders doctor dashboard sections", () => {
    renderWithProviders(
      <DoctorDashboard />,
      createAuthValue({ user: { id: "d-1", name: "Dr. Smith", email: "doc@example.com", role: "Doctor" } })
    );

    expect(screen.getByText("Assigned Patients")).toBeInTheDocument();
    expect(screen.getByText("Recent Consultations")).toBeInTheDocument();
  });
});

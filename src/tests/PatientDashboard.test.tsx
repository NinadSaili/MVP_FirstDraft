import React from "react";
import { screen } from "@testing-library/react";
import { PatientDashboard } from "../pages/PatientDashboard";
import { renderWithProviders } from "./testUtils";

describe("PatientDashboard", () => {
  it("renders patient dashboard sections", () => {
    renderWithProviders(<PatientDashboard />);

    expect(screen.getByText("Upcoming Consultation")).toBeInTheDocument();
    expect(screen.getByText("Assigned Habit Plan")).toBeInTheDocument();
  });
});

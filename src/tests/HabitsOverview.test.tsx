import React from "react";
import { screen } from "@testing-library/react";
import { HabitsOverview } from "../pages/HabitsOverview";
import { renderWithProviders, createAuthValue } from "./testUtils";

describe("HabitsOverview", () => {
  it("renders habit overview for clinicians", () => {
    renderWithProviders(
      <HabitsOverview />,
      createAuthValue({ user: { id: "d-1", name: "Dr. Smith", email: "doc@example.com", role: "Doctor" } })
    );

    expect(screen.getByText("Patient Habit Adherence")).toBeInTheDocument();
  });
});

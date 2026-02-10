import React from "react";
import { screen } from "@testing-library/react";
import { Habits } from "../pages/Habits";
import { renderWithProviders } from "./testUtils";

describe("Habits", () => {
  it("renders habit checklist", () => {
    renderWithProviders(<Habits />);

    expect(screen.getByText("Daily Habit Checklist")).toBeInTheDocument();
    expect(screen.getByText("Weekly progress")).toBeInTheDocument();
  });
});

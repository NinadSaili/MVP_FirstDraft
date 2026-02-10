import React from "react";
import { screen } from "@testing-library/react";
import { ConsultationsList } from "../pages/ConsultationsList";
import { renderWithProviders } from "./testUtils";

describe("ConsultationsList", () => {
  it("renders consultations list", () => {
    renderWithProviders(<ConsultationsList />);

    expect(screen.getByText("Consultations")).toBeInTheDocument();
    expect(screen.getAllByText(/Scheduled|Completed/).length).toBeGreaterThan(0);
  });
});

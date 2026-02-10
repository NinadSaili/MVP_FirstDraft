import React from "react";
import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { ConsultationDetail } from "../pages/ConsultationDetail";
import { renderWithProviders } from "./testUtils";

describe("ConsultationDetail", () => {
  it("renders consultation detail content", () => {
    renderWithProviders(
      <Routes>
        <Route path="/consultations/:id" element={<ConsultationDetail />} />
      </Routes>,
      undefined,
      ["/consultations/c-100"]
    );

    expect(screen.getByText("Consultation Detail")).toBeInTheDocument();
    expect(screen.getByLabelText("Session Notes")).toBeInTheDocument();
  });
});

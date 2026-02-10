import React from "react";
import { screen } from "@testing-library/react";
import { NotFound } from "../pages/NotFound";
import { renderWithProviders } from "./testUtils";

describe("NotFound", () => {
  it("renders not found message", () => {
    renderWithProviders(<NotFound />);

    expect(screen.getByText("Page not found")).toBeInTheDocument();
  });
});

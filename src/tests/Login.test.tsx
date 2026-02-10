import React from "react";
import { screen } from "@testing-library/react";
import { Login } from "../pages/Login";
import { renderWithProviders, createAuthValue } from "./testUtils";

const login = jest.fn();

describe("Login", () => {
  it("renders login form fields", () => {
    renderWithProviders(<Login />, createAuthValue({ login }));

    expect(screen.getByText("Welcome back")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Role")).toBeInTheDocument();
  });
});

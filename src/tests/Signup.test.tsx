import React from "react";
import { screen } from "@testing-library/react";
import { Signup } from "../pages/Signup";
import { renderWithProviders, createAuthValue } from "./testUtils";

const signup = jest.fn();

describe("Signup", () => {
  it("renders signup form fields", () => {
    renderWithProviders(<Signup />, createAuthValue({ signup }));

    expect(screen.getByText("Create your account")).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });
});

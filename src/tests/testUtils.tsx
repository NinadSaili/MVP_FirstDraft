import React from "react";
import { MemoryRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import { AuthContext, AuthContextValue } from "../context/AuthContext";
import type { AuthUser } from "../types";

export const createAuthValue = (overrides?: Partial<AuthContextValue>): AuthContextValue => {
  const user: AuthUser = {
    id: "user-1",
    name: "Test User",
    email: "test@example.com",
    role: "Patient"
  };

  return {
    user,
    token: "token-1",
    isAuthenticated: true,
    login: jest.fn(),
    signup: jest.fn(),
    logout: jest.fn(),
    ...overrides
  };
};

export const renderWithProviders = (
  ui: React.ReactElement,
  authValue?: AuthContextValue,
  initialEntries: string[] = ["/"]
) =>
  render(
    <AuthContext.Provider value={authValue ?? createAuthValue()}>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </AuthContext.Provider>
  );

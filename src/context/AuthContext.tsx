import React, { createContext, useCallback, useMemo, useState } from "react";
import type { AuthUser, UserRole } from "../types";

export type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (payload: { email: string; password: string; role: UserRole }) => Promise<void>;
  signup: (payload: { name: string; email: string; password: string; role: UserRole }) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const mockDelay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const login = useCallback(
    async ({ email, password, role }: { email: string; password: string; role: UserRole }) => {
      await mockDelay(500);
      if (!email || !password) {
        throw new Error("Please enter your credentials.");
      }
      setToken(`token-${Date.now()}`);
      setUser({
        id: `user-${Date.now()}`,
        name: role === "Doctor" ? "Dr. Rivera" : "Alex Patient",
        email,
        role
      });
    },
    []
  );

  const signup = useCallback(
    async ({ name, email, password, role }: { name: string; email: string; password: string; role: UserRole }) => {
      await mockDelay(700);
      if (!name || !email || !password) {
        throw new Error("Please complete all required fields.");
      }
      setToken(`token-${Date.now()}`);
      setUser({
        id: `user-${Date.now()}`,
        name,
        email,
        role
      });
    },
    []
  );

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      login,
      signup,
      logout
    }),
    [login, logout, signup, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

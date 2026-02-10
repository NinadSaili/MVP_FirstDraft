import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ROUTES } from "../utils/routes";

export const Header: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to={isAuthenticated ? ROUTES.consultations : ROUTES.login} className="text-lg font-semibold text-slate-900">
          SecureCare MVP
        </Link>
        <div className="flex items-center gap-4">
          {user && (
            <span className="text-sm text-slate-600">Signed in as {user.name}</span>
          )}
          {isAuthenticated ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Logout
            </button>
          ) : (
            <Link
              to={ROUTES.login}
              className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

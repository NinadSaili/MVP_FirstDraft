import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../utils/routes";

export const NotFound: React.FC = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
    <h1 className="text-2xl font-semibold text-slate-900">Page not found</h1>
    <p className="text-sm text-slate-600">We couldn't locate the page you requested.</p>
    <Link to={ROUTES.login} className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white">
      Return to login
    </Link>
  </div>
);

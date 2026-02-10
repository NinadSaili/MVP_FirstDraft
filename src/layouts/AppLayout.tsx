import React from "react";
import { Header } from "../components/Header";
import { Navigation } from "../components/Navigation";

export const AppLayout: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className="min-h-screen bg-slate-50">
    <Header />
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6">
      <Navigation />
      <main className="rounded-lg bg-white p-6 shadow-sm">{children}</main>
    </div>
  </div>
);

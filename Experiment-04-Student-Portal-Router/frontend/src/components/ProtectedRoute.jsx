import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";

const ProtectedRoute = () => {
  const { student, toast } = useAuth();
  if (!student) return <Navigate to="/login" replace />;

  const shell = Navbar();
  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-[#090B10] text-slate-900 dark:text-slate-100">
      {shell.sidebar}
      <div className="flex-1 flex flex-col min-w-0">
        {shell.header}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </main>
      </div>
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-white dark:bg-[#11141D] px-4 py-3 text-xs font-semibold text-slate-900 dark:text-white shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export default ProtectedRoute;

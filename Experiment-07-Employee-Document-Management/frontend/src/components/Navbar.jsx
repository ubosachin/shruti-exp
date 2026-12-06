import React from "react";
import { useAuth } from "../context/AuthContext";
const Navbar = () => {
  const { employee, logout } = useAuth();
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between">
      <div>
        <h1 className="text-base font-bold text-slate-900">Employee Document Vault</h1>
        <p className="text-xs text-slate-500">Secure Multer Upload &amp; JWT Access Control</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs font-semibold text-slate-900">{employee?.name}</p>
          <p className="text-[11px] text-slate-500">{employee?.employeeCode} | {employee?.department}</p>
        </div>
        <button onClick={logout} className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700">
          Logout
        </button>
      </div>
    </header>
  );
};
export default Navbar;

import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const Navbar = () => {
  const { student, logout } = useAuth();
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between">
      <div>
        <h1 className="text-base font-bold text-slate-900">Course Registration System</h1>
        <p className="text-xs text-slate-500">{student?.name} ({student?.admissionNo}) &mdash; Section {student?.section}</p>
      </div>
      <nav className="flex items-center gap-3 text-xs font-semibold">
        <NavLink to="/catalog" className={({ isActive }) => `px-3.5 py-1.5 rounded-md ${isActive ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"}`}>
          Course Catalog
        </NavLink>
        <NavLink to="/my-courses" className={({ isActive }) => `px-3.5 py-1.5 rounded-md ${isActive ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"}`}>
          My Registered Courses
        </NavLink>
        <button onClick={logout} className="px-3.5 py-1.5 rounded-md border border-slate-300 text-slate-700">Logout</button>
      </nav>
    </header>
  );
};
export default Navbar;

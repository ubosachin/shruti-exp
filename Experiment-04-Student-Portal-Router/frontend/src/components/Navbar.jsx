import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Shield, LayoutDashboard, BookOpen, UserCircle2, Lock, LogOut, Sun, Moon, Languages
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { student, isDark, setIsDark, language, setLanguage, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const initials = student?.name
    ? student.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "SC";

  const navItems = [
    { to: "/dashboard", label: language === "HI" ? "डैशबोर्ड" : "Dashboard", icon: LayoutDashboard },
    { to: "/courses", label: language === "HI" ? "पंजीकृत पाठ्यक्रम" : "Registered Courses", icon: BookOpen, badge: 5 },
    { to: "/profile", label: language === "HI" ? "छात्र प्रोफ़ाइल" : "Student Profile", icon: UserCircle2 }
  ];

  const pageTitle = location.pathname.startsWith("/courses/")
    ? "Course Details"
    : location.pathname.includes("/courses")
    ? "Registered Courses"
    : location.pathname.includes("/profile")
    ? "Student Profile"
    : "Dashboard";

  const sidebar = (
    <aside className="w-64 shrink-0 border-r border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0D1018] flex flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-tight">StudentDesk</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">2.0</span>
            </div>
            <p className="text-[11px] text-slate-500">Galgotias University</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111521] p-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">{student?.name}</p>
              <p className="text-[11px] font-mono text-indigo-400 truncate">{student?.admissionNo}</p>
            </div>
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-800/60">
            <span>Section {student?.section}</span>
            <span>Sem {student?.semester}</span>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/30">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2.5">
        <div className="rounded-xl border border-slate-800 bg-[#111521] p-3 text-[11px] text-slate-400 flex items-start gap-2">
          <Lock className="w-3.5 h-3.5 text-slate-500 mt-0.5 shrink-0" />
          <span>Session bound to <strong className="text-slate-200">{student?.role}</strong> workspace.</span>
        </div>
        <button
          onClick={() => { logout(); navigate("/login"); }}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/20"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out &amp; Switch Profile
        </button>
      </div>
    </aside>
  );

  const header = (
    <header className="sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-[#0D1018]/90 backdrop-blur px-6 py-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-500">{student?.badge}</span>
        <span className="text-slate-600">/</span>
        <span className="font-semibold">{pageTitle}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono font-semibold text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          LIVE SYNC
        </span>
        <button
          onClick={() => setLanguage((l) => (l === "EN" ? "HI" : "EN"))}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[11px] font-semibold text-slate-200"
        >
          <Languages className="w-3.5 h-3.5" />
          {language}
        </button>
        <button
          onClick={() => setIsDark((d) => !d)}
          className="rounded-lg border border-slate-700 bg-slate-800/70 p-1.5 text-amber-400"
          aria-label="Toggle Theme"
        >
          {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>
        <span className="rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[11px] font-semibold">
          {student?.role}
        </span>
        <button
          onClick={() => { logout(); navigate("/login"); }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-400"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </header>
  );

  return { sidebar, header };
};

export default Navbar;

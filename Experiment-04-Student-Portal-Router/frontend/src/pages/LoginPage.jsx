import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  Shield, GraduationCap, Users, Award, CheckCircle2, ArrowRight, LogIn, UserPlus, KeyRound, Sun
} from "lucide-react";
import { ROLE_PRESETS, useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { student, loginWithRole, registerStudent } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState("signin");
  const [selectedRole, setSelectedRole] = useState("STUDENT");
  const [identifier, setIdentifier] = useState(ROLE_PRESETS.STUDENT.admissionNo);
  const [password, setPassword] = useState("student123");

  const [regName, setRegName] = useState("");
  const [regAdm, setRegAdm] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regSection, setRegSection] = useState("52");

  if (student) return <Navigate to="/dashboard" replace />;

  const handleSelectRole = (key) => {
    setSelectedRole(key);
    setIdentifier(ROLE_PRESETS[key].admissionNo);
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    loginWithRole(selectedRole, identifier);
    navigate("/dashboard");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!regName || !regAdm || !regEmail) return;
    registerStudent({ name: regName, admissionNo: regAdm, email: regEmail, section: regSection });
    navigate("/dashboard");
  };

  const roleCards = [
    { key: "STUDENT", icon: GraduationCap },
    { key: "COORDINATOR", icon: Users },
    { key: "ADVISOR", icon: Award }
  ];

  return (
    <div className="min-h-screen bg-[#090B10] text-slate-100 flex flex-col">
      <header className="border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">StudentDesk</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">2.0</span>
            </div>
            <p className="text-[11px] text-slate-400">Academic &amp; Course Router Portal · Galgotias University</p>
          </div>
        </div>
        <button className="rounded-lg border border-slate-800 bg-[#111521] p-2 text-amber-400">
          <Sun className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-indigo-400">GALGOTIAS UNIVERSITY · SCSE</p>
            <h1 className="text-3xl font-extrabold tracking-tight mt-1">Choose Your Portal Workspace</h1>
            <p className="text-sm text-slate-400 mt-1">
              Select an academic profile below to pre-fill credentials and enter the React Router workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {roleCards.map(({ key, icon: Icon }) => {
              const info = ROLE_PRESETS[key];
              const active = selectedRole === key;
              return (
                <div
                  key={key}
                  onClick={() => handleSelectRole(key)}
                  className={`cursor-pointer rounded-2xl border p-4 transition ${
                    active
                      ? "border-indigo-500 bg-[#121629] shadow-lg shadow-indigo-500/10"
                      : "border-slate-800 bg-[#0E121B] hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">{info.title}</h3>
                        <p className="text-[11px] text-slate-400">{info.subtitle}</p>
                      </div>
                    </div>
                    {active && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-3">{info.program} (Sec {info.section})</p>
                  <ul className="mt-3 space-y-1.5 text-[11px] text-slate-300">
                    {info.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-400 truncate">{info.email}</span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold">
                      Select <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0E121B] overflow-hidden">
          <div className="grid grid-cols-2 border-b border-slate-800 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab("signin")}
              className={`py-3.5 flex items-center justify-center gap-2 ${
                tab === "signin" ? "border-b-2 border-indigo-500 text-white bg-[#131826]" : "text-slate-400"
              }`}
            >
              <LogIn className="w-3.5 h-3.5" /> Institutional Sign In
            </button>
            <button
              type="button"
              onClick={() => setTab("signup")}
              className={`py-3.5 flex items-center justify-center gap-2 ${
                tab === "signup" ? "border-b-2 border-indigo-500 text-white bg-[#131826]" : "text-slate-400"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" /> New Student Sign Up
            </button>
          </div>

          {tab === "signin" ? (
            <form onSubmit={handleSignIn} className="p-6 space-y-4">
              <div className="rounded-xl border border-slate-800 bg-[#121725] p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Target Workspace</p>
                    <p className="text-xs font-bold">{ROLE_PRESETS[selectedRole].title}</p>
                  </div>
                </div>
                <KeyRound className="w-4 h-4 text-slate-500" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Admission Number or University Email
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3.5 py-2.5 text-xs font-mono text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3.5 py-2.5 text-xs font-mono text-white"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 py-2.5 text-xs font-bold text-white flex items-center justify-center gap-2"
              >
                Enter {ROLE_PRESETS[selectedRole].title} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="p-6 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Shruti"
                  className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-xs text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Admission No.</label>
                <input
                  type="text"
                  value={regAdm}
                  onChange={(e) => setRegAdm(e.target.value)}
                  placeholder="23SCSE1011712"
                  className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-xs font-mono text-white"
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="shruti0916choudhary@gmail.com"
                    className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-xs text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Section</label>
                  <input
                    type="text"
                    value={regSection}
                    onChange={(e) => setRegSection(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 py-2.5 text-xs font-bold text-white"
              >
                Create Student Account
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};

export default LoginPage;

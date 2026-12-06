import React, { useState } from "react";
import axios from "axios";
import { API_BASE, AuthProvider, useAuth } from "./context/AuthContext";
import DocumentsPage from "./pages/DocumentsPage";

const AuthGate = () => {
  const { token, saveSession } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("Shruti");
  const [employeeCode, setEmployeeCode] = useState("EMP1712");
  const [department, setDepartment] = useState("Engineering");
  const [email, setEmail] = useState("shruti0916choudhary@gmail.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  if (token) return <DocumentsPage />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { name, employeeCode, department, email, password };
      const { data } = await axios.post(`${API_BASE}${endpoint}`, payload);
      saveSession(data.token, data.employee);
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h1 className="text-lg font-bold text-slate-900">Employee Document Vault</h1>
        <div className="flex gap-2 text-xs font-semibold">
          <button type="button" onClick={() => setMode("login")} className={`flex-1 py-1.5 rounded ${mode === "login" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Login</button>
          <button type="button" onClick={() => setMode("register")} className={`flex-1 py-1.5 rounded ${mode === "register" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Register</button>
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
        {mode === "register" && (
          <>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" value={employeeCode} onChange={(e) => setEmployeeCode(e.target.value)} placeholder="Employee Code" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
              <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Department" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
            </div>
          </>
        )}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        <button type="submit" className="w-full rounded-md bg-indigo-600 py-2 text-sm font-semibold text-white">
          {mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>
    </div>
  );
};

export default function App() {
  return <AuthProvider><AuthGate /></AuthProvider>;
}

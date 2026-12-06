import React, { useState } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import api from "./services/api";
import CatalogPage from "./pages/CatalogPage";
import MyBooksPage from "./pages/MyBooksPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

export default function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("exp09_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [mode, setMode] = useState("register");
  const [name, setName] = useState("Shruti");
  const [admissionNo, setAdmissionNo] = useState("23SCSE1011712");
  const [email, setEmail] = useState("shruti0916choudhary@gmail.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const payload = mode === "login" ? { email, password } : { name, admissionNo, email, password };
      const { data } = await api.post(endpoint, payload);
      localStorage.setItem("exp09_token", data.token);
      localStorage.setItem("exp09_user", JSON.stringify(data.user));
      setUser(data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <form onSubmit={handleAuth} className="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h1 className="text-lg font-bold text-slate-900">LibraTrack Campus Library</h1>
          <div className="flex gap-2 text-xs font-semibold">
            <button type="button" onClick={() => setMode("login")} className={`flex-1 py-1.5 rounded ${mode === "login" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Login</button>
            <button type="button" onClick={() => setMode("register")} className={`flex-1 py-1.5 rounded ${mode === "register" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Register</button>
          </div>
          {error && <p className="text-xs text-red-600">{error}</p>}
          {mode === "register" && (
            <>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
              <input type="text" value={admissionNo} onChange={(e) => setAdmissionNo(e.target.value)} placeholder="Admission No." className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
            </>
          )}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
          <button type="submit" className="w-full rounded-md bg-indigo-600 py-2 text-sm font-semibold text-white">
            {mode === "login" ? "Sign In" : "Register & Continue"}
          </button>
          <p className="text-[11px] text-slate-500">Seeded Librarian login: librarian@galgotiasuniversity.edu.in / admin123</p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between">
        <div>
          <h1 className="text-base font-bold text-slate-900">LibraTrack</h1>
          <p className="text-xs text-slate-500">Campus Library System &mdash; {user.name} ({user.role})</p>
        </div>
        <nav className="flex items-center gap-3 text-xs font-semibold">
          <NavLink to="/catalog" className={({ isActive }) => `px-3.5 py-1.5 rounded-md ${isActive ? "bg-indigo-600 text-white" : "text-slate-700"}`}>Catalog</NavLink>
          <NavLink to="/my-books" className={({ isActive }) => `px-3.5 py-1.5 rounded-md ${isActive ? "bg-indigo-600 text-white" : "text-slate-700"}`}>My Issued Books</NavLink>
          {user.role === "admin" && (
            <NavLink to="/admin" className={({ isActive }) => `px-3.5 py-1.5 rounded-md ${isActive ? "bg-indigo-600 text-white" : "text-slate-700"}`}>Admin</NavLink>
          )}
          <button onClick={() => { localStorage.removeItem("exp09_token"); localStorage.removeItem("exp09_user"); setUser(null); }} className="px-3.5 py-1.5 rounded-md border border-slate-300 text-slate-700">Logout</button>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/my-books" element={<MyBooksPage />} />
          {user.role === "admin" && <Route path="/admin" element={<AdminDashboardPage />} />}
          <Route path="*" element={<Navigate to="/catalog" replace />} />
        </Routes>
      </main>
    </div>
  );
}

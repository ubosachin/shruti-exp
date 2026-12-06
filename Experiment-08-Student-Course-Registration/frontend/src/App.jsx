import React, { useState } from "react";
import axios from "axios";
import { Navigate, Route, Routes } from "react-router-dom";
import { API_BASE, AuthProvider, useAuth } from "./context/AuthContext";
import CourseCatalogPage from "./pages/CourseCatalogPage";
import MyCoursesPage from "./pages/MyCoursesPage";

const AuthScreen = () => {
  const { saveSession } = useAuth();
  const [mode, setMode] = useState("register");
  const [name, setName] = useState("Shruti");
  const [admissionNo, setAdmissionNo] = useState("23SCSE1011712");
  const [section, setSection] = useState("52");
  const [email, setEmail] = useState("shruti0916choudhary@gmail.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const endpoint = mode === "login" ? "/students/login" : "/students/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { name, admissionNo, section, semester: 7, email, password };
      const { data } = await axios.post(`${API_BASE}${endpoint}`, payload);
      saveSession(data.token, data.student);
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h1 className="text-lg font-bold text-slate-900">Student Course Registration</h1>
        <div className="flex gap-2 text-xs font-semibold">
          <button type="button" onClick={() => setMode("login")} className={`flex-1 py-1.5 rounded ${mode === "login" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Login</button>
          <button type="button" onClick={() => setMode("register")} className={`flex-1 py-1.5 rounded ${mode === "register" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Register</button>
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
        {mode === "register" && (
          <>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Student Name" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" value={admissionNo} onChange={(e) => setAdmissionNo(e.target.value)} placeholder="Admission No." className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
              <input type="text" value={section} onChange={(e) => setSection(e.target.value)} placeholder="Section" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
            </div>
          </>
        )}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        <button type="submit" className="w-full rounded-md bg-indigo-600 py-2 text-sm font-semibold text-white">
          {mode === "login" ? "Sign In" : "Register & Enter"}
        </button>
      </form>
    </div>
  );
};

const Gate = () => {
  const { token } = useAuth();
  if (!token) return <AuthScreen />;
  return (
    <Routes>
      <Route path="/catalog" element={<CourseCatalogPage />} />
      <Route path="/my-courses" element={<MyCoursesPage />} />
      <Route path="*" element={<Navigate to="/catalog" replace />} />
    </Routes>
  );
};

export default function App() {
  return <AuthProvider><Gate /></AuthProvider>;
}

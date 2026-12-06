import React, { createContext, useContext, useState } from "react";
export const API_BASE = "http://127.0.0.1:4008/api/v1";
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("exp08_token") || "");
  const [student, setStudent] = useState(() => {
    const raw = localStorage.getItem("exp08_student");
    return raw ? JSON.parse(raw) : null;
  });
  const saveSession = (nextToken, nextStudent) => {
    localStorage.setItem("exp08_token", nextToken);
    localStorage.setItem("exp08_student", JSON.stringify(nextStudent));
    setToken(nextToken);
    setStudent(nextStudent);
  };
  const logout = () => {
    localStorage.removeItem("exp08_token");
    localStorage.removeItem("exp08_student");
    setToken("");
    setStudent(null);
  };
  return <AuthContext.Provider value={{ token, student, saveSession, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);

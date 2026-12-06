import React, { createContext, useContext, useState } from "react";
export const API_BASE = "http://127.0.0.1:4007/api/v1";
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("exp07_token") || "");
  const [employee, setEmployee] = useState(() => {
    const raw = localStorage.getItem("exp07_emp");
    return raw ? JSON.parse(raw) : null;
  });
  const saveSession = (nextToken, nextEmp) => {
    localStorage.setItem("exp07_token", nextToken);
    localStorage.setItem("exp07_emp", JSON.stringify(nextEmp));
    setToken(nextToken);
    setEmployee(nextEmp);
  };
  const logout = () => {
    localStorage.removeItem("exp07_token");
    localStorage.removeItem("exp07_emp");
    setToken("");
    setEmployee(null);
  };
  return <AuthContext.Provider value={{ token, employee, saveSession, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);

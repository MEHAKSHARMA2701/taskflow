import { createContext, useContext, useState } from "react";
import client from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("taskflow_token"));

  const isAuthenticated = Boolean(token);

  async function login(email, password) {
    // FastAPI's OAuth2 login expects form-encoded data with "username" as the field name.
    const form = new URLSearchParams();
    form.append("username", email);
    form.append("password", password);

    const response = await client.post("/auth/login", form, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    const newToken = response.data.access_token;
    localStorage.setItem("taskflow_token", newToken);
    setToken(newToken);
  }

  async function register(email, password) {
    await client.post("/auth/register", { email, password });
  }

  function logout() {
    localStorage.removeItem("taskflow_token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
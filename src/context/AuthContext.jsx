import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("tz_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("tz_user", JSON.stringify(user));
    else localStorage.removeItem("tz_user");
  }, [user]);

  const register = async ({ name, email, password }) => {
    const res = await api.post("/auth/register", { name, email, password });
    // backend returns { id, name, email }
    return res.data;
  };

  const login = async ({ email, password }) => {
    const res = await api.post("/auth/login", { email, password });
    // { id, name, email, message }
    setUser({
      id: res.data.id,
      name: res.data.name,
      email: res.data.email,
    });
    return res.data;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

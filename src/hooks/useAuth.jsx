import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

const TOKEN_KEY = "imovies_token";
const USER_KEY = "imovies_user";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(false);

  const persistSession = (newToken, newUser) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  };

  const loginUser = async (credentials) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/login", credentials);
      persistSession(data.token, data.user);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const registerUser = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/register", payload);
      persistSession(data.token, data.user);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const loginAdmin = async (credentials) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/admin/login", credentials);
      persistSession(data.token, data.user);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const registerAdmin = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/admin/register", payload);
      persistSession(data.token, data.user);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const updateUserSession = (newToken, newUser) => {
    persistSession(newToken, newUser);
  };

  useEffect(() => {
    if (!token) {
      setUser(null);
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(token && user),
        isAdmin: user?.role === "admin",
        loginUser,
        registerUser,
        loginAdmin,
        registerAdmin,
        logout,
        updateUserSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};

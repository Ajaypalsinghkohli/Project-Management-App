import React, { createContext, useState, useContext, useEffect } from "react";
import toast from "react-hot-toast";
import API from "../services/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Load user on app start
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await API.get("/api/auth/userinfo");
        setUser(data.data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
        logout(false);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      const { data } = await API.post("/api/auth/login", {
        email,
        password,
      });

      // 🔥 FIX: access data.data.token and data.data.user
      localStorage.setItem("token", data.data.token);
      setUser(data.data.user);

      toast.success(data.message || "Login successful!");
      return { success: true };

    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      toast.error(message);
      return { success: false, error: message };
    }
  };


  // ✅ REGISTER
  const register = async (name, email, password) => {
    try {
      const { data } = await API.post("/api/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", data.data.token);
      setUser(data.data.user);

      toast.success(data.message || "Registration successful!");
      return { success: true };

    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
      return { success: false, error: message };
    }
  };


  // ✅ LOGOUT
  const logout = (showToast = true) => {
    localStorage.removeItem("token");
    setUser(null);
    if (showToast) toast.success("Logged out successfully");
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

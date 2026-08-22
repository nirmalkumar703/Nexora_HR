import { createContext, useEffect, useState } from "react";
import {
  login as loginService,
  signup as signupService,
  getCurrentUser,
  logout as logoutService,
  getStoredUser,
  isAuthenticated,
} from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      if (!isAuthenticated()) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();

        if (response.success) {
          setUser(response.data);
          localStorage.setItem(
            "nexora_user",
            JSON.stringify(response.data)
          );
        }
      } catch (error) {
        console.error("Session restore failed:", error);
        logoutService();
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  async function login(email, password) {
    const response = await loginService(email, password);

    if (response.success) {
      setUser(response.data.user);
    }

    return response;
  }

  async function signup(userData) {
    const response = await signupService(userData);

    if (response.success && response.data?.user) {
      setUser(response.data.user);
    }

    return response;
  }

  function logout() {
    logoutService();
    setUser(null);
  }

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
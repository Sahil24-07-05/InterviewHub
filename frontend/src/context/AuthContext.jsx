/* eslint-disable no-unused-vars */
import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser } from "../services/api/authService";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = ({ token, user }) => {
    localStorage.setItem("token", token);

    setToken(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");

    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const restoreUser = async () => {
      const savedToken = localStorage.getItem("token");

      if (!savedToken) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();

        setToken(savedToken);
        setUser(response.user);
        setLoading(false);
      } catch (error) {
        logout();
        setLoading(false);
      }
    };

    restoreUser();
  }, []);

  const value = {
    user,
    token,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

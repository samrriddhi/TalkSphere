import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import { api } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("talksphere_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  // Restore logged-in user when the app starts
  useEffect(() => {
    const restoreUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        localStorage.removeItem("talksphere_user");
        setLoading(false);
        return;
      }

      try {
        const data = await api.getCurrentUser();

        setUser(data.user);

        localStorage.setItem(
          "talksphere_user",
          JSON.stringify(data.user)
        );
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("talksphere_user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreUser();
  }, []);

  // REAL BACKEND LOGIN
  const login = async (email, password) => {
    if (!email || !password) {
      throw new Error(
        "Enter your email and password."
      );
    }

    const data = await api.login({
      email,
      password
    });

    // Save JWT
    localStorage.setItem("token", data.token);

    // Save user
    localStorage.setItem(
      "talksphere_user",
      JSON.stringify(data.user)
    );

    setUser(data.user);

    return data.user;
  };

  // REAL BACKEND REGISTER
  const register = async (data) => {
    const response = await api.register(data);

    // If backend registration returns a token,
    // log the user in immediately.
    if (response.token) {
      localStorage.setItem(
        "token",
        response.token
      );
    }

    if (response.user) {
      localStorage.setItem(
        "talksphere_user",
        JSON.stringify(response.user)
      );

      setUser(response.user);
    }

    return response.user;
  };

  const updateUser = async (patch) => {
    const data = await api.updateCurrentUser(patch);
    setUser(data.user);
    localStorage.setItem("talksphere_user", JSON.stringify(data.user));
    return data.user;
  };

  const refreshUser = async () => {
    const {user: current} = await api.getCurrentUser();
    setUser(current);
    localStorage.setItem("talksphere_user", JSON.stringify(current));
    return current;
  };
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("talksphere_user");

    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      updateUser,
      refreshUser
    }),
    [user, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
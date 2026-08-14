import React, { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const demoUser = {
  name: "Alex Morgan",
  username: "alex",
  email: "demo@talksphere.com",
  nativeLanguage: "English",
  learningLanguage: "French",
  xp: 740,
  level: 4,
  streak: 7,
  lessonsCompleted: 12,
  vocabularyLearned: 186,
  quizAccuracy: 92,
  vrSessions: 8
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("talksphere_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = (email, password) => {
    if (!email || !password) throw new Error("Enter your email and password.");
    const next = { ...demoUser, email };
    localStorage.setItem("talksphere_user", JSON.stringify(next));
    setUser(next);
    return next;
  };

  const register = (data) => {
    const next = {
      ...demoUser,
      name: data.name,
      username: data.username,
      email: data.email,
      nativeLanguage: data.nativeLanguage,
      learningLanguage: data.learningLanguage,
      xp: 0,
      level: 1,
      streak: 0,
      lessonsCompleted: 0,
      vocabularyLearned: 0,
      quizAccuracy: 0,
      vrSessions: 0
    };
    localStorage.setItem("talksphere_user", JSON.stringify(next));
    setUser(next);
    return next;
  };

  const updateUser = (patch) => {
    setUser((current) => {
      const next = { ...current, ...patch };
      localStorage.setItem("talksphere_user", JSON.stringify(next));
      return next;
    });
  };

  const logout = () => {
    localStorage.removeItem("talksphere_user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout, updateUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
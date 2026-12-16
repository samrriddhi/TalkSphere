import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Learn from "./pages/Learn";
import Lessons from "./pages/Lessons";
import LessonDetails from "./pages/LessonDetails";
import Vocabulary from "./pages/Vocabulary";
import Flashcards from "./pages/Flashcards";
import Quizzes from "./pages/Quizzes";
import Coach from "./pages/Coach";
import Pronunciation from "./pages/Pronunciation";
import VRExperience from "./pages/VRExperience";
import Progress from "./pages/Progress";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AppLayout from "./layouts/AppLayout";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="panel">Restoring session...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
function AppRoutes() {
  const [toast, setToast] = useState(null);

  const notify = (message, type = "success") => {
    setToast({ message, type });
    window.clearTimeout(window.__talksphereToast);
    window.__talksphereToast = window.setTimeout(() => setToast(null), 3000);
  };

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/restaurant"
          element={
            <main style={{ padding: "3vw" }}>
              <VRExperience notify={notify} />
            </main>
          }
        />
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login notify={notify} />} />
        <Route path="/register" element={<Register notify={notify} />} />
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard notify={notify} />} />
          <Route path="learn" element={<Learn />} />
          <Route path="lessons" element={<Lessons />} />
          <Route
            path="lessons/:id"
            element={<LessonDetails notify={notify} />}
          />
          <Route path="vocabulary" element={<Vocabulary notify={notify} />} />
          <Route path="flashcards" element={<Flashcards notify={notify} />} />
          <Route path="quizzes" element={<Quizzes notify={notify} />} />
          <Route
            path="pronunciation"
            element={<Pronunciation notify={notify} />}
          />
          <Route path="coach" element={<Coach />} />
          <Route path="vr" element={<VRExperience notify={notify} />} />
          <Route path="progress" element={<Progress />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="profile" element={<Profile notify={notify} />} />
          <Route path="settings" element={<Settings notify={notify} />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {toast && (
        <div role="status" className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
